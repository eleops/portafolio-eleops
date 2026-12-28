import { useTextos } from '../i18n'

export function Contacto() {
  const { t } = useTextos()

  return (
    <footer className="f band" id="contacto">
      <h2>{t.contacto.titulo}</h2>
      <div className="ct">
        <a className="mail" href="mailto:leonelvelez314@gmail.com">
          leonelvelez314@gmail.com
        </a>
        <a className="mail" href="https://www.linkedin.com/in/leonelvelez3141/">
          linkedin.com/in/leonelvelez3141
        </a>
        <p className="lugar">Guayaquil, Ecuador</p>
      </div>
    </footer>
  )
}
