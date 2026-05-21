# Security Specification - JUSTIFIKISI

## Data Invariants
1. A document or folder cannot exist without being tied to a valid `userId`.
2. A user can only read and write their own documents, folders, and generation rounds.
3. Only an administrator can modify user roles or plans.
4. Document IDs and User IDs must be valid alphanumeric strings.
5. Generation rounds (`rounds`) contain immutable prompts and system instructions after creation.

## The Dirty Dozen Payloads

### 1. Identity Spoofing (Documents)
**Attempt**: Create a document with a different `userId` than the authenticated user.
```json
{
  "title": "Malicious Doc",
  "content": "Secret info",
  "userId": "other-user-uuid",
  "createdAt": "2024-04-29T12:00:00Z",
  "updatedAt": "2024-04-29T12:00:00Z"
}
```
**Expected**: `PERMISSION_DENIED`

### 2. Privilege Escalation (User Profile)
**Attempt**: A regular user tries to set themselves as an admin.
```json
{
  "role": "admin"
}
```
**Expected**: `PERMISSION_DENIED`

### 3. Cross-User Read (Rounds)
**Attempt**: A user tries to read a generation round belonging to someone else.
**Expected**: `PERMISSION_DENIED`

### 4. Shadow Update (Folders)
**Attempt**: Update a folder with a "ghost field" `isPublic: true` when it's not in the schema.
```json
{
  "name": "My Folder",
  "isPublic": true
}
```
**Expected**: `PERMISSION_DENIED`

### 5. Document ID Poisoning
**Attempt**: Create a folder with a massively oversized ID.
**Expected**: `PERMISSION_DENIED`

### 6. Unauthorized Delete (Templates)
**Attempt**: A user tries to delete a public template they didn't create.
**Expected**: `PERMISSION_DENIED`

### 7. Resource Exhaustion (Long Prompt)
**Attempt**: Send a 10MB string as a prompt in a `Round`.
**Expected**: `PERMISSION_DENIED` (via rule size limits)

### 8. Orphaned Document (Missing Folder)
**Attempt**: Create a document tied to a `folderId` that doesn't exist.
**Expected**: `PERMISSION_DENIED` (relational check)

### 9. Outcome Tampering (Rounds)
**Attempt**: A user tries to modify the `outputData` of a round after it's been generated.
**Expected**: `PERMISSION_DENIED` (if marked as immutable or action-restricted)

### 10. Temporal Integrity Attack
**Attempt**: Set a `createdAt` date in the future.
**Expected**: `PERMISSION_DENIED` (must use server time)

### 11. Anonymous Write
**Attempt**: Write to `folders` without any authentication.
**Expected**: `PERMISSION_DENIED`

### 12. PII Leak (User Search)
**Attempt**: List all users and their emails without being an admin.
**Expected**: `PERMISSION_DENIED`
