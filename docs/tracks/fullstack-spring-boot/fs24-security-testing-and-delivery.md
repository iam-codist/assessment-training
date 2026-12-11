<!-- Generated from tracks/fullstack-spring-boot/fs24-security-testing-and-delivery.mdx. Edit the MDX source. -->

[Track overview](README.md)

# Admin security, testing and delivery checklist

Guided extension · 10 min read

## Learn

Authentication establishes who the caller is; authorization decides what that caller may do. A frontend route guard improves navigation, but the server must protect every admin endpoint. This capstone is a guided implementation checklist, not a completed authentication system.

Choose and document a supported Spring Security approach. For a same-origin session-based application, use a server session, protected cookies, password hashing, server-side authorization and CSRF tokens for state-changing requests. Configure SPA login and CSRF handling for the selected framework version rather than disabling CSRF to make a failing request pass.

## Example

Define behaviour before implementing writes:

| Scenario | Expected API behaviour |
| --- | --- |
| Public service list | 200 without admin sign-in |
| Unknown service slug | 404 |
| Missing/invalid submitted title | 400 with a readable field error |
| Duplicate slug | 409 with a clear conflict message |
| Anonymous admin write | 401 for the documented JSON API contract |
| Signed-in non-admin write | 403 |
| Valid authorized create | 201 and a Location for the resource |
| Valid authorized delete | 204; subsequent read is 404 |

Add Validation to the backend. Use input DTO constraints such as `@NotBlank` and `@Size`, trigger validation with `@Valid`, and translate errors consistently with controller advice. Map a duplicate-slug conflict deliberately; do not treat every database failure as a conflict.

## In My First App

Implement one admin operation at a time: authorize → validate → service transaction → repository → response. Save the service and its ordered features atomically. Do not log passwords or return exception stack traces to the browser.

For delivery, host the Spring Boot process and PostgreSQL on suitable services. GitHub Pages serves static files and cannot run this Java backend. The iamcodist course itself remains a static Pages site. Configure the frontend API URL, HTTPS and a specific CORS allowlist only if the app uses separate origins. Credentialed CORS cannot use `*` as the allowed origin.

## Practice

Complete this capstone in a dedicated learning environment:

1. Verify the schema and public reads against PostgreSQL, not only an in-memory substitute.
2. Create an authorized service, reload the frontend and confirm the row persists.
3. Reject an invalid title, duplicate slug and an unauthorized write.
4. Confirm a failed multi-table write leaves no partial service/features.
5. Verify login, logout, CSRF handling and direct API authorization independently of the UI.
6. Test mobile navigation, direct URL refresh, loading, error and empty states.
7. Keep credentials in server configuration; apply migrations and document backup/recovery before real deployment.

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

A successful build proves compilation, not authentication or persistence. Test the actual HTTP response, database record and frontend behaviour. Do not call the admin application production-ready until these flows work. Future lessons can expand this capstone into complete authenticated CRUD and deployment walkthroughs.

</details>

## Further reading

[Spring Security CSRF](https://docs.spring.io/spring-security/reference/servlet/exploits/csrf.html) · [Spring validation guide](https://spring.io/guides/gs/validating-form-input/) · [Spring Boot testing](https://docs.spring.io/spring-boot/reference/testing/index.html)

---

[← Shared state and Redux Toolkit](fs23-shared-state-and-redux.md) · [Track overview](README.md)
