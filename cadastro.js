
// 1. Selecionar o elemento pelo ID
        var campoCep = document.getElementById('cep');
        // 2. Adicionar o event listener para o evento 'blur'(executado quando é retirado o mouse)
        campoCep.addEventListener('blur', function () {
            let valorCep = campoCep.value; // pegar o valor do campoCep
            fetch("https://viacep.com.br/ws/" + valorCep + "/json/")
                .then(response => response.json())
                .then(data => {
                    console.log(data);
                    document.getElementById('localidade').value = data.localidade || '';
                    document.getElementById('estado').value = data.estado ||'';
                    document.getElementById('bairro').value = data.bairro ||'';
                    document.getElementById('logradouro').value = data.logradouro ||'';
                    mudaBorda(0)
                })
                .catch(error => mudaBorda(1));
        });
        function mudaBorda(cor) {
            if (cor == 1) {
                campoCep.style.border = '4px solid red';
            } else {
                campoCep.style.border = '4px solid green';
            }
        };
      
      
      // Redirecionar ao clicar no botão Confirmar
      document.getElementById('confirmarbotao').addEventListener('click', function(event) {
      event.preventDefault(); // impede o envio do formulário
      alert("Cadastro realizado com sucesso!"); // opcional
      window.location.href = "codigo.html"; // redireciona para a página de código de brinde
     
      
      });


