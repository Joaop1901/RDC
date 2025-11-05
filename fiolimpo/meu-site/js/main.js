// main.js
document.addEventListener('DOMContentLoaded', function () {
  const steps = Array.from(document.querySelectorAll('.form-step'));
  const stepCircles = document.querySelectorAll('.step-circle');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const barra = document.getElementById('progressBar');
  let current = 0;

  // ======== FUNÇÕES ========

  function showStep(index) {
    steps.forEach((s, i) => s.classList.toggle('d-none', i !== index));
    stepCircles.forEach((sc, i) => sc.classList.toggle('active', i === index));
    prevBtn.disabled = index === 0;
    nextBtn.textContent = index === steps.length - 1 ? "ENVIAR" : "PRÓXIMO PASSO";
    atualizarProgresso(index + 1);
  }

  function atualizarProgresso(passoAtual) {
    const total = steps.length;
    const porcentagem = (passoAtual / total) * 100;
    barra.style.width = `${porcentagem}%`;
  }

  // ======== BOTÕES ========

  nextBtn.addEventListener('click', function () {
    if (current < steps.length - 1) {
      current++;
      showStep(current);
    } else {
      // Último passo — envia o formulário
      const form = document.getElementById('solicitacaoForm');
      const nome = form.querySelector('[name="nome"]').value.trim();
      const telefone = form.querySelector('[name="telefone"]').value.trim();
      const email = form.querySelector('[name="email"]').value.trim();
      const descricao = form.querySelector('[name="descricao"]').value.trim();
      const cep = form.querySelector('[name="cep"]').value.trim();
      const rua = form.querySelector('[name="rua"]').value.trim();
      const numero = form.querySelector('[name="numero"]').value.trim();
      const bairro = form.querySelector('[name="bairro"]').value.trim();
      const cidade = form.querySelector('[name="cidade"]').value.trim();

      if (!nome || !telefone || !descricao || !cep || !rua || !numero || !bairro || !cidade) {
        alert("⚠️ Por favor, preencha todos os campos obrigatórios.");
        return;
      }

      // Mostra mensagem de sucesso
      const msg = document.getElementById('msgSucesso');
      msg.classList.remove('d-none');
      msg.textContent = "✅ Solicitação enviada com sucesso! Nossa equipe entrará em contato.";

      // Reset
      form.reset();
      current = 0;
      showStep(current);

      setTimeout(() => msg.classList.add('d-none'), 6000);
    }
  });

  prevBtn.addEventListener('click', function () {
    if (current > 0) {
      current--;
      showStep(current);
    }
  });

  // ======== INTEGRAÇÃO VIA CEP ========
  const cepInput = document.getElementById('cep');
  const ruaInput = document.querySelector('input[name="rua"]');
  const bairroInput = document.querySelector('input[name="bairro"]');
  const cidadeInput = document.querySelector('input[name="cidade"]');

  cepInput.addEventListener('blur', async function () {
    const cep = this.value.replace(/\D/g, '');
    if (cep.length !== 8) {
      alert('CEP inválido! Digite 8 números.');
      return;
    }

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await response.json();

      if (data.erro) {
        alert('CEP não encontrado!');
        return;
      }

      ruaInput.value = data.logradouro || '';
      bairroInput.value = data.bairro || '';
      cidadeInput.value = `${data.localidade}/${data.uf}` || '';

    } catch (error) {
      console.error('Erro ao buscar CEP:', error);
      alert('Não foi possível buscar o endereço. Tente novamente.');
    }
  });

  // ======== BARRA DE COOKIES ========
  const banner = document.getElementById('cookie-banner');
  const acceptBtn = document.getElementById('acceptCookies');
  const declineBtn = document.getElementById('declineCookies');
  const choice = localStorage.getItem('cookieConsent');

  if (!choice) banner.classList.add('show');

  acceptBtn.addEventListener('click', () => {
    localStorage.setItem('cookieConsent', 'accepted');
    banner.classList.remove('show');
  });

  declineBtn.addEventListener('click', () => {
    localStorage.setItem('cookieConsent', 'declined');
    banner.classList.remove('show');
  });

  // ======== TIMELINE REVEAL ========
  function timelineReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const windowH = window.innerHeight;

    reveals.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < windowH - 60) el.classList.add('revealed');
    });
  }

  window.addEventListener('scroll', timelineReveal);
  window.addEventListener('resize', timelineReveal);
  timelineReveal();

  // ======== ANIMAÇÃO TIMELINE ========
  const items = document.querySelectorAll('.timeline-item');
  function revealOnScroll() {
    const triggerBottom = window.innerHeight * 0.85;
    items.forEach(item => {
      const top = item.getBoundingClientRect().top;
      if (top < triggerBottom) {
        const content = item.querySelector('.content');
        if (content) {
          content.style.opacity = '1';
          content.style.transform = 'translateY(0)';
        }
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();

  // Inicializa formulário
  showStep(current);
});
