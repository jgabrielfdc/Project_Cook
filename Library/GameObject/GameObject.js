class GameObject{

    changeObject(target,required_step,actual_step){
		getElement(target).onmouseup = function () {
			let hamburguer_step = plate.getPlate(required_step);
			hamburguer_step.src = getImage(actual_step);
			hamburguer_step.id = actual_step;
		}
    }
}

export default GameObject;