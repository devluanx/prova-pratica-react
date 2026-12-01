
import { useState } from 'react'

function ListaDuvidas() {
  const [duvida, setDuvida] = useState('')
  const [duvidas, setDuvidas] = useState([])
  function adicionarDuvida(evento) {
    evento.preventDefault()

    if (duvida.trim() === '') {
      return
    }
    const novaDuvida = {
      id: Date.now(),
      texto: duvida.trim()
    }
    setDuvidas((anterior) => [...anterior, novaDuvida])
    setDuvida('')
  }
  function removerDuvida(id) {
    setDuvidas((anterior) =>
      anterior.filter((item) => item.id !== id)
    )
  }

  return (
<section className="lista-duvidas">
<h2>Minhas dúvidas</h2>

 <p>Anote aqui suas dúvidas sobre os conteúdos estudados.</p>

 <form onSubmit={adicionarDuvida}>
  <input
          type="text"
  placeholder="Digite sua dúvida..."
  value={duvida}
    onChange={(evento) => setDuvida(evento.target.value)}
        />

 <button type="submit">Adicionar dúvida</button>
    </form>
   <ul>   {duvidas.map((item) => (   <li key={item.id}>
  {item.texto}
 <button onClick={() => removerDuvida(item.id)}> Remover </button></li>
        ))}
      </ul>
    </section>
  )
}

export default ListaDuvidas
