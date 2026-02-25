let actualSection=$("#balcony__container");
class PageController{
    pageSwitcher(page){
        switch(page){
            case "balcony":  
                this.setActualPage(page)
                break;
            case "kitchen":
                this.setActualPage(page)
                break;
            case "office":
                this.setActualPage(page)
                break;
            default:
                break;
        }
    }

    setActualPage(page){
        // Verifica se já existe alguma sessão sendo apresentada 
        $(actualSection).css('z-index',2);

        // Seleciona a sessão a ser apresentada 
        actualSection=$(`#${page}__container`);

        // Altera seu index para que fique visivel
        $(actualSection).css('z-index',3);
    }
}

let page = new PageController();

export default page;