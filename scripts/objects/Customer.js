import Produtos from "./Produtos.js";
let randomSkin;
let randomFace;
let randomTimer;
let generateCustomer = undefined;
let balconyAmountCustomers = 0;

class Customer extends Produtos{
	constructor() {
		// Habilita a Herança de Produto 
		super()
		
		// Executa assim que carrega o objeto

		// Cria um cliente
		this.createCustomer();	
		
	}

	createCustomer(){
		// Recupera a Quantidade de Clientes atualmente
		balconyAmountCustomers=$('.customer').length

		// Verifica se tem espaço no balcão para criar mais clientes
		if(balconyAmountCustomers>=3){ return;}

		// Gera Um Intervalo Aleatorio para a criação de um novo cliente
		let customerGenerateInterval=(Math.floor(Math.random() * 14 + 2) * 1000);

		// Cria um novo elemento para armazenar o cliente e os pedidos
		let customer=newElement('div');
		$(customer).addClass('customer');

		// Cria o Cliente
		$(customer).append(this.createOrderList())
		$(customer).append(this.createCustomerVisual())

		// Adiciona o cliente ao container
		$('#customer__container').append(customer);

		// Limpa o Intervalo para Criação do Cliente
		clearInterval(generateCustomer);

		// Gera um novo cliente de acordo com o intervalo gerado anteriormente
		generateCustomer = setInterval(this.createCustomer.bind(this), customerGenerateInterval);
	}

	createOrder(){
		this.orders=[];
		// Define uma quantdade entre 1 a 3 pedidos
		let orderAmount=randomNumber(2);

		for(let i=0;i<orderAmount;i++){
			// Recupera o indice de um produto aleatorio
			let randomProduct=randomNumber(this.products.length-1)-1;

			// Recupera esse produto da lista de produtos
			let order=this.products[randomProduct];

			// Adiciona o produto para uma lista de produtos
			this.orders.push(order);
		}

		// Retorna a lista de pedidos em forma de Array
		return this.orders;
	}

	createOrderList(){
		// Recupera uma lista aleatoria de pedidos
		let that=this;
		let orders=this.createOrder();

		// Cria um container para os pedidos do cliente e a barra de satisfação
		let customerOrderList=newElement('div');
		$(customerOrderList).addClass('customer__order');

		// Cria a lista de pedidos
		let orderList=newElement('ul');
		$(orderList).addClass('orders__list');

		// Cria cada um dos pedidos da lista
		orders.forEach(item=>{
			let listItem=newElement('li');
			let itemImage=newElement('img');

			$(itemImage).attr('src',getImage(item));

			$(listItem).append(itemImage);

			$(orderList).append(listItem);
		})

		// Cria a barra de paciencia do cliente
		let pacienceProgress=newElement('progress');
		let maxValue=61;
		$(pacienceProgress).attr('max',maxValue);
		$(pacienceProgress).attr('min',0);
		$(pacienceProgress).attr('value',maxValue);
		$(pacienceProgress).addClass('happy');

		let customerSatisfaction=setInterval(function(){
			// Recupera o visual do cliente no elemento 
			let customerVisual=$($(pacienceProgress).parent().parent().find('.customer__visual'));

			if($(pacienceProgress).attr('value')<=2){
				// Caso o Valor chegue ao fim o cliente sai insatisfeito
				that.deleteCustomer($($(pacienceProgress).parent().parent()));

				// Finaliza o Timing
				clearInterval(customerSatisfaction);
			}

			$(pacienceProgress).val(maxValue--);
			if(maxValue<=40 && maxValue>=21){
				$(pacienceProgress).removeClass('happy')
				$(pacienceProgress).addClass('neutral');
				$(customerVisual).attr('src',getImage('customer/mulher_neutra'));
			}
			if(maxValue<=20){
				$(pacienceProgress).removeClass('neutral')
				$(pacienceProgress).addClass('angry');
				$(customerVisual).attr('src',getImage('customer/mulher_brava'));
			}
		},1000);
		
		$(customerOrderList).append(orderList);
		$(customerOrderList).append(pacienceProgress);

		return customerOrderList;
	}

	createCustomerVisual(){
		let customer=newElement('img');
		$(customer).attr('src',getImage('customer/mulher_feliz'));
		$(customer).addClass("customer__visual");
		$(customer).attr('height',150);

		return customer;
	}

	
	deleteCustomer(customer){
		$(customer).remove();
	}
}



// Customer.prototype.createOrderList = function () {

// 	let orderList = this.generateOrder();

// 	let customerOrderList = document.createElement('div');
// 	customerOrderList.className = 'orders';
// 	let self = this;

// 	for (let item of orderList) {
// 		console.log('chegou Pedidos')
// 		// customerOrderList.appendChild(self.createOrderItem(item))
// 	}

// 	return customerOrderList;
// }

// Customer.prototype.createOrderItem = function (order) {
// 	let item = document.createElement('img');
// 	item.className = 'order';
// 	item.src = getImage(order);
// 	item.style.height = '40px';
// 	item.style.width = '40px';
// 	item.innerText = order;
// 	item.id = order;
// 	item.style.border = '3px dotted #F00'
// 	return item;
// }

// Customer.prototype.createFace = function () {
// 	let customerFace = document.createElement('div')
// 	customerFace.className = 'face';
// 	customerFace.innerText = this.generateCustomerAttributes().face;
// 	customerFace.style.backgroundColor = this.generateCustomerAttributes().skin;
// 	customerFace.style.border = '3px solid #000'

// 	return customerFace
// }

// Customer.prototype.createCustomer = function () {
	// if (deskSize <= 4) {

	// 	//Criando o elemento do cliente e recuperando suas caracteristicas e pedidos
	// 	let customer = document.createElement('div');

	// 	customer.className = 'cliente';
	// customer.appendChild(this.createOrderList());
	// customer.appendChild(this.createFace());

	// 	let clientList = getElement('customer__container');
	// clientList.appendChild(customer);

	// 	// Limpa o intervalo anterior (se existir)
	// 	clearInterval(customerGenerator);

	// 	// Define um novo intervalo com o novo tempo aleatório
	// 	customerGenerator = setInterval(this.createCustomer.bind(this), randomTimer);
	// }

	// // Atualiza a quantidade de pessoas no balcão
	// deskSize = getElement('clientes').children.length;
// }

// Customer.prototype.verifyOrders = function (customerObject) {
// 	let orderAmount = customerObject.children[0].children.length;
// 	if (orderAmount < 1) {
// 		this.finished+=1;
// 		getElement('atendido').innerText=this.finished;
// 		customerObject.remove();
// 	}
// }

let customer=new Customer();

export default customer;