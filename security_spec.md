# Psychdle Hub – Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Strict Ownership & PII Isolation**: `users/{userId}` and `users/{userId}/modules/{moduleId}` contain private email addresses and learning logs; only `request.auth.uid == userId` may read or write them. No `allow list` on `users`.
2. **Leaderboard Privacy**: `leaderboard/{userId}` stores ONLY `uid`, `displayName`, `xp`, `weeklyXp`, `weekId`, `level`, `streak`, `badgeCount`, `isPublic`, `updatedAt`. No email or contact fields may ever exist on `leaderboard`.
3. **Anti-Cheat XP Progression**:
   - On `create`: `0 <= xp <= 2000` (permits fair local guest migration), `0 <= weeklyXp <= xp`, `level == int(xp / 250) + 1`.
   - On `update`: `xp >= existing().xp && xp <= existing().xp + 250`, `weeklyXp` increases by at most `+250` within the same `weekId` or resets to `0..250` on a new `weekId`, and `level == int(xp / 250) + 1`.
4. **Atomic Profile-Leaderboard Consistency**: Updating `leaderboard/{userId}` verifies via `getAfter()` that `users/{userId}.xp == incoming().xp` and `users/{userId}.displayName == incoming().displayName`.
5. **Temporal & Structural Integrity**: Server timestamps (`request.time`), immutable `uid` and `createdAt`, strict `hasAll`/`hasOnly` keys, and explicit `.size()` checks on every string, list, and map.
6. **Feedback & Contact Privacy**: `feedback/{feedbackId}` may contain optional `contactEmail`; readable only by the submitting user (`resource.data.uid == request.auth.uid`) or the verified platform admin (`request.auth.token.email == 'fabio.huerzeler@gmail.com' && request.auth.token.email_verified == true`). Only the admin may toggle `status` (`open` / `resolved`).

## 2. The "Dirty Dozen" Attack Payloads (All MUST Return PERMISSION_DENIED)
1. **Cross-User Profile Read**: Authenticated user B attempts `get(/users/userA)` -> DENIED.
2. **User Collection Scraping**: Authenticated user B attempts `list(/users)` -> DENIED.
3. **Cross-User Module Tampering**: Authenticated user B attempts `set(/users/userA/modules/amdpdle)` -> DENIED.
4. **XP Injection Attack (+99999 XP)**: User A updates `users/userA` with `xp: existing.xp + 99999` -> DENIED (max +250/update).
5. **XP Rollback / Negative XP**: User A updates `users/userA` with `xp: -50` or `xp < existing.xp` -> DENIED.
6. **Level Spoofing**: User A sets `xp: 100, level: 99` -> DENIED (`level != int(xp/250)+1`).
7. **Leaderboard Desync Cheat**: User A writes `leaderboard/userA` with `xp: existing.xp + 200` without atomically updating `users/userA` -> DENIED (`getAfter` mismatch).
8. **Shadow / Ghost Field Injection**: User A adds `{ isAdmin: true }` or `{ email: "leak@x.ch" }` to `leaderboard/userA` or `feedback/f1` -> DENIED (`hasOnly` rejection).
9. **Client Timestamp Spoofing**: User A sends `updatedAt: Timestamp.fromDate(new Date('2099-01-01'))` -> DENIED (`!= request.time`).
10. **ID Poisoning / Invalid Module ID**: User A writes to `/users/userA/modules/fake!module` -> DENIED (`isValidModuleId`).
11. **String / Array DoS Exhaustion**: User A submits a 50KB `displayName`, 50KB `message`, or 500-element `badges` array -> DENIED (`.size()` limits).
12. **Feedback Cross-Read & Unverified Admin Spoof**: User B reads User A's `feedback/{id}` or sets `status: 'resolved'` with `email_verified: false` -> DENIED.
13. **Duel Session Scraping**: Authenticated user attempts `list(/duels)` without `array-contains` matching `request.auth.uid` -> DENIED (`allow list` requires `request.auth.uid in resource.data.participantUids`).
14. **Duel Co-Player Tampering**: Player A modifies `/duels/{roomId}/players/playerB` or injects a 13th player / arbitrary `gameIndex` jump -> DENIED (owner-only player writes + strict `affectedKeys().hasOnly(...)` action branches).
15. **Duel Answer Retroactive Edit & Non-Participant Read**: A player tries to `update` their submitted answer in `/duels/{roomId}/submissions/{subId}` after seeing others' answers, or a non-participant reads `/players` or `/submissions` -> DENIED (`allow update: if false`, `isDuelParticipant(roomId)` gate).
16. **Duel Invite Spoofing & Presence Tampering**: User B sends a `/duelInvites` doc for a duel they are not a participant of, reads User A's incoming invites, or modifies `/presence/userA` -> DENIED (`isDuelParticipant`, recipient-scoped `allow list`, owner-only presence writes).



