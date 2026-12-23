import Brand from './Brand'
import Form from './Form'
export default function Access({ join = false }) {
  return (
    <main className="center">
      <section className="panel stack">
        <Brand />
        <h1>{join ? 'Create your store' : 'Welcome back'}</h1>
        <Form action={join ? 'register' : 'login'}>
          {join && (
            <>
              <label>
                Display name
                <input required name="name" maxLength={60} />
              </label>
              <label>
                Store handle
                <input
                  required
                  name="handle"
                  placeholder="maya"
                  pattern="[a-zA-Z0-9][a-zA-Z0-9_\-]{2,29}"
                />
              </label>
            </>
          )}
          <label>
            Email
            <input type="email" required name="email" autoComplete="email" />
          </label>
          <label>
            Password
            <input
              type="password"
              required
              name="password"
              minLength={10}
              maxLength={128}
              placeholder="10+ characters"
              autoComplete={join ? 'new-password' : 'current-password'}
            />
          </label>
          <button className="btn">{join ? 'Create free store' : 'Log in'}</button>
        </Form>
        <a className="underline" href={join ? '/login' : '/register'}>
          {join ? 'Already registered? Log in' : 'New here? Create a store'}
        </a>
      </section>
    </main>
  )
}
