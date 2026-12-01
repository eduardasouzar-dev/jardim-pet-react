
import { useState } from 'react'
import './Servico.css'

const servicos = [
  {
    icon: '🛁',
    nome: 'Banho',
    descricao: 'Um banho caprichado para deixar seu pet limpinho, cheiroso e confortável.'
  },
  {
    icon: '✂️',
    nome: 'Tosa',
    descricao: 'Cuidados com a pelagem para manter seu bichinho bonito e bem cuidado.'
  },
  {
    icon: '🧴',
    nome: 'Hidratação',
    descricao: 'Tratamento especial para manter os pelos macios, saudáveis e brilhantes.'
  },
  {
    icon: '🐶',
    nome: 'Banho e tosa',
    descricao: 'Um cuidado completo para renovar o visual e o bem-estar do seu pet.'
  },
  {
    icon: '🐾',
    nome: 'Corte de unhas',
    descricao: 'Manutenção das unhas para mais conforto e segurança no dia a dia.'
  },
  {
    icon: '🪮',
    nome: 'Desembolo',
    descricao: 'Cuidado delicado para remover nós e facilitar a manutenção da pelagem.'
  }
]

function Servico() {
  const [mensagem, setMensagem] = useState('')

  function solicitarAgendamento(event) {
    event.preventDefault()

    setMensagem(
      'Formulário preenchido! O próximo passo será conectar o agendamento ao sistema do Jardim Pet.'
    )
  }

  return (
    <main className="servico-page">

      {/* Apresentação */}
      <section className="servico-hero">
        <div className="servico-hero-conteudo">
          <span className="servico-etiqueta">
            Cuidado em cada detalhe
          </span>

          <h1>
            Um banho,
            <span> uma dose extra de fofura.</span>
          </h1>

          <p>
            Banho, tosa e outros cuidados para deixar seu
            companheiro pronto para espalhar alegria por aí.
          </p>

          <a href="#agendamento" className="servico-botao">
            Agendar um horário
            <span>→</span>
          </a>
        </div>

        {/* Imagem da abertura */}
        <div className="servico-hero-imagem">
          <img
            src="/images/cachorro-no-banho.jpg"
            alt="Cachorro recebendo cuidados durante o banho"
          />
        </div>
      </section>

      {/* Lista de serviços */}
      <section className="servico-lista">
        <div className="servico-titulo">
          <span className="servico-etiqueta">
            Um cuidado para cada necessidade
          </span>

          <h2>
            Nossos serviços
          </h2>

          <p>
            Tudo o que seu melhor amigo precisa para ficar
            limpinho, confortável e cheio de alegria.
          </p>
        </div>

        <div className="servico-grid">
          {servicos.map((servico) => (
            <article className="servico-card" key={servico.nome}>
              <div className="servico-icone">
                {servico.icon}
              </div>

              <h3>{servico.nome}</h3>

              <p>{servico.descricao}</p>

              <a href="#agendamento">
                Quero agendar <span>→</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Chamada para agendamento */}
      <section className="servico-chamada">
        <div>
          <span className="servico-etiqueta">
            Um tempinho para cuidar de quem você ama
          </span>

          <h2>
            Quer agendar o banho
            <span> do seu pet?</span>
          </h2>

          <p>
            Escolha o serviço, conte um pouquinho sobre seu
            bichinho e vamos preparar esse momento especial.
          </p>
        </div>

        <a href="#agendamento" className="servico-botao servico-botao-claro">
          Fazer agendamento <span>→</span>
        </a>
      </section>

      {/* Formulário */}
      <section className="servico-agendamento-section" id="agendamento">
        <div className="servico-agendamento-intro">
          <span className="servico-etiqueta">
            Vamos marcar?
          </span>

          <h2>
            Agende um momento
            <span> de cuidado.</span>
          </h2>

          <p>
            Preencha as informações abaixo para solicitar
            um horário para seu pet.
          </p>
        </div>

        <form
          className="servico-agendamento-form"
          onSubmit={solicitarAgendamento}
        >
          <div className="servico-agendamento-campo">
            <label htmlFor="nomeTutor">Seu nome</label>

            <input
              type="text"
              id="nomeTutor"
              name="nomeTutor"
              placeholder="Como podemos chamar você?"
              required
            />
          </div>

          <div className="servico-agendamento-campo">
            <label htmlFor="nomePet">Nome do seu pet</label>

            <input
              type="text"
              id="nomePet"
              name="nomePet"
              placeholder="Nome do bichinho"
              required
            />
          </div>

          <div className="servico-agendamento-campo">
            <label htmlFor="servico">Qual serviço deseja?</label>

            <select id="servico" name="servico" required defaultValue="">
              <option value="" disabled>Selecione um serviço</option>

              {servicos.map((servico) => (
                <option key={servico.nome} value={servico.nome}>
                  {servico.nome}
                </option>
              ))}
            </select>
          </div>

          <div className="servico-agendamento-campo">
            <label htmlFor="data">Data desejada</label>

            <input
              type="date"
              id="data"
              name="data"
              required
            />
          </div>

          <div className="servico-agendamento-campo">
            <label htmlFor="horario">Horário desejado</label>

            <select id="horario" name="horario" required defaultValue="">
              <option value="" disabled>Selecione um horário</option>
              <option value="09:00">09:00</option>
              <option value="10:00">10:00</option>
              <option value="11:00">11:00</option>
              <option value="13:00">13:00</option>
              <option value="14:00">14:00</option>
              <option value="15:00">15:00</option>
              <option value="16:00">16:00</option>
            </select>
          </div>

          <div className="servico-agendamento-campo">
            <label htmlFor="telefone">Telefone para contato</label>

            <input
              type="tel"
              id="telefone"
              name="telefone"
              placeholder="(00) 00000-0000"
              required
            />
          </div>

          <div className="servico-agendamento-campo servico-agendamento-campo-completo">
            <label htmlFor="observacoes">
              Alguma observação sobre seu pet? (opcional)
            </label>

            <textarea
              id="observacoes"
              name="observacoes"
              rows="4"
              placeholder="Conte algo que devemos saber..."
            />
          </div>

          <div className="servico-agendamento-acoes">
            <button type="submit" className="servico-botao">
              Solicitar agendamento <span>→</span>
            </button>

            {mensagem && (
              <p className="servico-agendamento-mensagem">
                {mensagem}
              </p>
            )}
          </div>
        </form>
      </section>

    </main>
  )
}

export default Servico
