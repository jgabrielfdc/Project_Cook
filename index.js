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

toArray(getElement('navigation').querySelectorAll('button')).forEach((item)=>{
    item.onclick=(event)=>{
        event.preventDefault();
        let pageName=event.target.name;
        page.pageSwitcher(pageName);
    }
})

// trilha_sonora.play();