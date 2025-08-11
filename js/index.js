// Função para mostrar mensagem de sucesso e redirecionar
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const successMessage = document.getElementById('successMessage');
    
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Previne o envio padrão do formulário
        
        // Validação básica dos campos
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const terms = document.querySelector('input[name="terms"]').checked;
        
        if (!username || !password) {
            alert('Por favor, preencha todos os campos!');
            return;
        }
        
        if (!terms) {
            alert('Você deve aceitar os Termos de Uso!');
            return;
        }
        
        // Mostrar mensagem de sucesso
        successMessage.textContent = 'Login realizado com sucesso!';
        successMessage.style.display = 'block';
        
        // Limpar o formulário
        loginForm.reset();
        
        // Redirecionar para portal.html após 2 segundos
        setTimeout(function() {
            window.location.href = 'portal.html';
        }, 2000);
    });
});
