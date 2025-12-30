import { LOCAL_STORAGE } from "./constants.js";
import db from "./db.js";
import { deleteInternModal, internDetailModal, internRows, internScoreModal } from "./references.js";

let selectedIntern;
let mode = 'ADD';

export const onAddInternClick = () => {
    internDetailModal.style.display = 'grid';
    mode = 'ADD';
}

export const closeModal = (e) => {
    const modal = e.target.parentElement;
    modal.parentElement.style.display = 'none';
    modal.querySelector('form')?.reset();
}

export const handleDetailsSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const internDetails = {};

    for (let [key, value] of formData.entries()) {
        internDetails[key] = value;
    }

    if(mode === "ADD")
        db.insert("interns", internDetails, LOCAL_STORAGE.MULTI);

    if(mode === "EDIT") {
        const interns = db.get("interns", LOCAL_STORAGE.MULTI);
        const internIndex = interns.findIndex(i => i.employee_id === selectedIntern.employee_id);
        interns[internIndex] = internDetails;
        db.insert("interns", interns);
    }

    e.target.reset();
    internDetailModal.style.display = 'none';

    populateInternTable();
}

const populateInternTable = () => {
    const internsList = db.get("interns", LOCAL_STORAGE.MULTI);
    const scoresList = db.get("scores", LOCAL_STORAGE.MULTI);

    internRows.innerHTML = '';
    for (let intern of internsList) {
        const tr = document.createElement("tr");

        const nameTD = document.createElement("td");
        nameTD.textContent = `${intern.name} ${intern.surname}`;
        tr.appendChild(nameTD);

        const averageTD = document.createElement("td");
        const internScores = scoresList.filter(s => s.employee_id === intern.employee_id);
        const sum = internScores.reduce((sum, current) => sum + current.average, 0);
        const overallAvg = sum / (internScores.length || 1);
        averageTD.textContent = overallAvg || 'NA';
        tr.appendChild(averageTD);

        const mentorTD = document.createElement("td");
        mentorTD.textContent = `${intern.mentor}`;
        tr.appendChild(mentorTD);

        const actionTD = document.createElement("td");

        const addScoreBtn = document.createElement("button");
        addScoreBtn.textContent = 'Add Score';
        addScoreBtn.classList.add("btn-primary");

        addScoreBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            selectedIntern = intern;
            internScoreModal.style.display = 'grid';
        });

        actionTD.appendChild(addScoreBtn);

        const editInternBtn = document.createElement("button");
        editInternBtn.textContent = 'Edit';
        editInternBtn.classList.add("btn-primary");

        editInternBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            selectedIntern = intern;
            mode = 'EDIT';
            onEditInternClick();
        });

        actionTD.appendChild(editInternBtn);

        const deleteInternBtn = document.createElement("button");
        deleteInternBtn.textContent = 'Delete';
        deleteInternBtn.classList.add("btn-secondary");

        deleteInternBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            selectedIntern = intern;
            showDeleteModal();
        });

        actionTD.appendChild(deleteInternBtn);

        tr.appendChild(actionTD);

        internRows.appendChild(tr);
    }
}

const showDeleteModal = () => deleteInternModal.style.display = 'grid';
const hideDeleteModal = () => deleteInternModal.style.display = 'none';

export const cancelDeletion = () => {
    selectedIntern = null;
    hideDeleteModal()
}

export const deleteIntern = () => {
    if (!selectedIntern) return;
    const intern = selectedIntern;

    const interns = db.get("interns", LOCAL_STORAGE.MULTI);

    const internIndex = interns.findIndex(internRecord => internRecord.employee_id === intern.employee_id);
    interns.splice(internIndex, 1);
    db.insert("interns", interns);

    selectedIntern = null;
    hideDeleteModal();
    populateInternTable();
}

const onEditInternClick = () => {
    if (!selectedIntern) return;
    internDetailModal.style.display = 'grid';

    for (let key in selectedIntern) {
        const value = selectedIntern[key];
        document.querySelector(`input[name=${key}]`).value = value;
    }
}

export const addInternScores = (e) => {
    e.preventDefault();

    const scores = {};
    let sum = 0;
    for(let [key, value] of new FormData(e.target)){
        scores[key] = value;
        sum += parseInt(value || '0');
    }
    scores.average = sum / 6;
    scores.employee_id = selectedIntern.employee_id;

    db.insert("scores", scores, LOCAL_STORAGE.MULTI);
    internScoreModal.style.display = 'none';
    populateInternTable();
}

populateInternTable();