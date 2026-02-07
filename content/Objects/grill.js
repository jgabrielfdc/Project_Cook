import plate from "./Plate.js";
import trash from "./Trash.js";
class Grill {
	constructor() {
		this.grillElement = getElement('grelha');
		this.grillSlots = 3;

		this.serveMeat()
	}

	serveMeat(){
		this.grillElement.onmouseup = () => {
			toArray(document.querySelectorAll('img.meat-item')).forEach(item => {
				item.onmouseup = () => {
					if (item.id === 'cooked_meat') {
						const breadPlate = plate.getPlate('bread_base');
	
						if (breadPlate) {
							item.parentNode.remove()
							breadPlate.id = 'burguer_step';
							breadPlate.src = getImage("burguer_step");
	
							this.updateGrillVisual();
						}
					}
				}
			})
		}
		
	}

	cookMeat(meatItem){

		const meatIcon=meatItem[0];
		const meatProgress=meatItem[1];
		this.updateGrillVisual();
		let cookingTime=1;

		const cookingProgress=setInterval(()=>{
			meatProgress.value=cookingTime++;
		},1000);
	
		setTimeout(() => {
			meatIcon.id = 'cooked_meat';
			meatIcon.src = getImage('carne_assada');
			this.updateGrillVisual();
			clearInterval(cookingProgress);
			this.burnMeat(meatItem)
		}, 5000);
	}

	burnMeat(meatItem){
		let meatIcon=meatItem[0];
		let meatProgress=meatItem[1];
		let burningTime=1;

		meatProgress.value=0;
		meatProgress.max=8;
		meatProgress.id="queimando";

		const burningProgress=setInterval(()=>{
			meatProgress.value=burningTime++;
		},1000);

		const burnLimit=setTimeout(()=>{
			meatIcon.oncontextmenu=(event)=>{
				event.preventDefault();
				if(trash.trashMenu(event)){
					this.updateGrillVisual();
					meatIcon.parentNode.remove();
				};
			}
			meatIcon.src=getImage('burned_meat');
			meatIcon.id='burned_meat';
			
			meatProgress.id="burned";
			
			clearInterval(burningProgress);
			clearTimeout(burnLimit);
		},8000);
	
	
	}

	updateGrillVisual(){
		const topoGrelha = document.getElementById('topo__grelha');
		if (this.grillElement.children.length === 0) {
	
			topoGrelha.style.backgroundImage = `url("${getImage('grelha_off')}")`;
	
		} else {
	
			topoGrelha.style.backgroundImage = `url("${getImage('grelha_on')}")`;
	
		}
	}

}

const grill=new Grill();

export default grill