// //* # Objetos
import page from "./controller/PageController.js";
// import soda from "./content/Objects/soda.js";
// import bread from "./content/Objects/bread.js";
// import cheese from "./content/Objects/cheese.js";
// import lettuce from "./content/Objects/lettuce.js";
// import meat from "./content/Objects/meat.js";

// //* # Componentes GUI
// import recipe_book from "./content/UI/RecipeBook.js";

// let audio=document.getElementById('musica_ambiente');

// let trilha_sonora=new Audio(getSound("balcao"));
let actualSection=undefined;
// getElement('navigation').querySelectorAll('button')
toArray($('#navigation button')).forEach((item)=>{
    item.onclick=(event)=>{

        // Verifica qual botão foi selecionado e adiciona destaque
        if(actualSection!==undefined){
            $(actualSection).css('background-color','transparent');
        }
        actualSection=$(event.target)
        $(actualSection).css('background-color','#08000034')

        // Evita de recarregar a pagina
        event.preventDefault();

        // Recupera o nome da sessão a ser apresentada
        let pageName=event.target.name;

        // Altera a sessão de acordo com o clicado atualmente
        page.pageSwitcher(pageName);
    }
})
// trilha_sonora.play();