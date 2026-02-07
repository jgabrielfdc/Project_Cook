class PageController{
    pageSwitcher(page){
        let container=$('#container__app');
        switch(page){
            case "balcony":
                console.log("Balcão");
                // container.load('./clients.html');
                break;
            case "kitchen":
                console.log("Cozinha")
                break;
            case "office":
                console.log("Escritorio")
                break;
            default:
                console.log("Pagina Inexistente")
                break;
        }
    }
}

let page = new PageController();

export default page;