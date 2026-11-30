
document.addEventListener("DOMContentLoaded", function () {

    const lista = document.getElementById("routineList");
    const calendarButton = document.getElementById("calendarButton");
    const datePicker = document.getElementById("datePicker");
    const dateText = document.querySelector(".date-text");


    /* =====================================
       ATUALIZAR DATA
    ===================================== */

    function formatarData(valor) {

        const data = new Date(valor + "T12:00:00");

        return data.toLocaleDateString("pt-BR", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    }


    /* =====================================
       ABRIR CALENDÁRIO
    ===================================== */

    calendarButton.addEventListener("click", function () {

        datePicker.style.display = "block";

        if (typeof datePicker.showPicker === "function") {

            try {
                datePicker.showPicker();
            } catch (erro) {
                // Continua permitindo selecionar manualmente.
            }

        }

    });


    /* =====================================
       SELECIONAR DATA
    ===================================== */

    datePicker.addEventListener("change", function () {

        if (!this.value) return;

        dateText.textContent = formatarData(this.value);

        datePicker.style.display = "none";

    });


    /* =====================================
       FECHAR CALENDÁRIO
    ===================================== */

    document.addEventListener("click", function (event) {

        const clicouBotao =
            calendarButton.contains(event.target);

        const clicouCampo =
            datePicker.contains(event.target);

        if (!clicouBotao && !clicouCampo) {

            datePicker.style.display = "none";

        }

    });


    /* =====================================
       BOTÕES DOS MEDICAMENTOS
    ===================================== */

    lista.addEventListener("click", function (event) {

        const botao = event.target.closest("button");

        if (!botao) return;

        const linha = botao.closest(".routine-row");

        if (!linha) return;


        /* JÁ TOMEI */

        if (botao.classList.contains("taken-button")) {

            const botaoTomado =
                linha.querySelector(".taken-button");

            const botaoNaoTomado =
                linha.querySelector(".not-taken-button");

            botaoTomado.classList.add("selected");

            botaoNaoTomado.classList.remove("selected");

            linha.dataset.status = "tomado";

        }


        /* NÃO TOMEI */

        if (botao.classList.contains("not-taken-button")) {

            const botaoNaoTomado =
                linha.querySelector(".not-taken-button");

            const botaoTomado =
                linha.querySelector(".taken-button");

            botaoNaoTomado.classList.add("selected");

            botaoTomado.classList.remove("selected");

            linha.dataset.status = "nao-tomado";

        }


        /* EXCLUIR MEDICAMENTO */

        if (botao.classList.contains("delete-button")) {

            const nomeMedicamento =
                linha.querySelector(
                    ".medicine-details strong"
                ).textContent;

            const confirmar = confirm(
                "Deseja realmente excluir " +
                nomeMedicamento +
                " da rotina?"
            );

            if (confirmar) {

                linha.remove();

            }

        }


        /* MAIS OPÇÕES */

        if (botao.classList.contains("more-button")) {

            const nomeMedicamento =
                linha.querySelector(
                    ".medicine-details strong"
                ).textContent;

            alert(
                "Mais opções para: " +
                nomeMedicamento
            );

        }

    });


});
// SELEÇÃO DO MENU LATERAL

const itensMenu = document.querySelectorAll(".item-menu");

itensMenu.forEach((item) => {

    item.addEventListener("click", function (event) {

        event.preventDefault();

        // Remove a seleção dos outros itens
        itensMenu.forEach((menu) => {
            menu.classList.remove("ativo");
            menu.removeAttribute("aria-current");
        });

        // Ativa o item clicado
        this.classList.add("ativo");
        this.setAttribute("aria-current", "page");

    });

});