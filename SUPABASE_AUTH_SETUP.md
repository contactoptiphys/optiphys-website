# OptiPhys Supabase Auth setup

## Local configuration

1. Copy `.env.example` to `.env.local` in the project root.
2. Set `VITE_SUPABASE_URL` to the Project URL shown in your Supabase dashboard and set `VITE_SUPABASE_PUBLISHABLE_KEY` to its publishable key. Keep Supabase secret keys and `service_role` keys out of browser environment variables.
3. In Supabase Authentication, enable the Email provider, new user signups, and **Confirm email**. Leave the standard signup and recovery email templates in place so the confirmation links use the requested redirects.
4. In Authentication → URL Configuration, allow these exact redirect URLs for the local Vite server.

   - `http://localhost:3000/auth/confirm`
   - `http://localhost:3000/reset-password`

5. Start or restart `npm run dev` and open `http://localhost:3000`. Open the site on the same hostname you entered in Supabase.

Supabase's built-in email service can be used for project team addresses. Set up custom SMTP before testing with other addresses or opening signup to customers.

## Administrator account

Public signup creates a customer account. Once the intended admin has signed up and verified their email, copy their user ID from Authentication → Users. Run this statement in your Supabase SQL Editor after replacing `ADMIN_USER_UUID` with that verified user's ID.

```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb)
  || '{"role":"super_admin"}'::jsonb
where id = 'ADMIN_USER_UUID'::uuid
  and email_confirmed_at is not null
returning id, email;
```

Sign out and back in at `/login` to pick up the role. That page sends administrators to `/admin` and customers to `/app`. The two account pages currently show the signed-in email and a logout action. When customer records are added, their database policies must enforce ownership with Row Level Security. Admin privileges for those records must be enforced in the database or server.

## Verify the connection

Start signup by entering an email and selecting **Send verification link**. The Supabase email opens the password setup page after the address is verified. If you verify your email but leave before setting the password, use **Forgot password?** to finish setting it. Verify login, logout, password reset, and access to each account page. New accounts appear under Authentication → Users.

For production, configure the same two environment variables on the hosting platform. Set the Supabase Site URL to the production homepage and allow `https://optiphys.com/auth/confirm` and `https://optiphys.com/reset-password`. Use a host configuration that serves the Vite application on direct visits to those routes.
