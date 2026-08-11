function EnvError() {
  return (
    <div className="rb-env-error">
      <h1>Faltan variables de entorno de Supabase</h1>
      <p>
        Retrobook no puede arrancar porque no encuentra <code>VITE_SUPABASE_URL</code> y/o{' '}
        <code>VITE_SUPABASE_ANON_KEY</code>.
      </p>
      <ol>
        <li>
          Copia el archivo <code>.env.example</code> y renómbralo a <code>.env</code>.
        </li>
        <li>
          Entra en tu proyecto de Supabase, ve a <strong>Settings &gt; API</strong> y copia la
          "Project URL" y la clave "anon public".
        </li>
        <li>
          Pega esos valores en <code>.env</code>.
        </li>
        <li>
          Reinicia el servidor con <code>npm run dev</code>.
        </li>
      </ol>
    </div>
  )
}

export default EnvError
