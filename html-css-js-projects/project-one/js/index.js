import { addInternScores, cancelDeletion, closeModal, deleteIntern, handleDetailsSubmit, onAddInternClick } from "./event-handlers.js";
import { addInternBtn, allCloseBtns, cancelDeleteBtn, deleteInternBtn, internDetailsForm, internScoreForm } from "./references.js";

addInternBtn.addEventListener("click", onAddInternClick);

for(let index = 0; index < allCloseBtns.length; index++) {
    const closeBtn = allCloseBtns.item(index);
    closeBtn.addEventListener("click", closeModal);
}

internDetailsForm.addEventListener("submit", handleDetailsSubmit);
internScoreForm.addEventListener("submit", addInternScores);

deleteInternBtn.addEventListener("click", deleteIntern);
cancelDeleteBtn.addEventListener("click", cancelDeletion);