import grill from "./grill.js";
class Meat {
	meatID = 'meat';
	meatTexture = getImage("carne_crua");
	meatSource = getElement('meat');
	meatCookingTime=5

	constructor() {
		this.addGrillMeat()
	}

	createMeat() {
		const meatItem=document.createElement('div');
		const meatIcon = document.createElement('img');
		const meatProgress=document.createElement('meter');

		meatItem.id="meat_item";

		meatIcon.src = this.meatTexture;
		meatIcon.id = "raw_meat";
		meatIcon.className='meat-item';

		meatProgress.value=0;
		meatProgress.min=0;
		meatProgress.max=5;
		meatProgress.id="cooking";

		meatItem.prepend(meatProgress);
		meatItem.prepend(meatIcon);

		return meatItem;
	}

	addGrillMeat() {

		this.meatSource.onmouseup= () => {
			const currentSlots = grill.grillElement.children.length;
			if (currentSlots < grill.grillSlots) {
				let meatItem = this.createMeat();

				grill.grillElement.appendChild(meatItem);
				grill.cookMeat(meatItem.children);
			} else {
				console.warn('Grelha cheia. Não é possível adicionar mais carne.');
			}
		};
	}
}
const meat=new Meat();
export default meat;