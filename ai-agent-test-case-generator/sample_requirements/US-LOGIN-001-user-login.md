# US-LOGIN-001: User Login

As a registered customer, I want to log in with email and password so that I can access my cart, checkout, and invoices.

## Acceptance Criteria

- Valid credentials redirect to the home or account area with an active session.
- Invalid password shows a clear error without revealing whether the email exists.
- Empty email or password fields show inline validation messages.
- Session persists across page navigation until logout.

## Tags

authentication, smoke, regression