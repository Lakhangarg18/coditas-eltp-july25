import { useState } from "react";
import styles from "./App.module.scss";
import Header from "./components/Header/Header";
import InternForm from "./components/InternForm/InternForm";
import Main from "./components/Main/Main";
import Modal from "./components/Modal/Modal";
import Button from "./components/Button/Button";
import type { Intern } from "./components/Main/Main.types";

const App = () => {
  const [internList, setInternList] = useState<Intern[]>([]);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [selectedIntern, setSelectedIntern] = useState<Intern | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleAddIntern = () => setShowRegisterModal(true);

  const addIntern = (intern: Intern) => {
    const newIntern = {...intern, id: `${Math.random() * 999999}${Date.now()}`}
    setInternList([...internList, newIntern]);
    setSelectedIntern(null);
    setShowRegisterModal(false);
  }

  const updateIntern = (intern: Intern) => {
    if(!intern.id) return;
    setInternList(interns => interns.map(i => i.id === intern.id ? intern : i));
    setSelectedIntern(null);
    setShowUpdateModal(false);
  }

  const deleteIntern = (intern: Intern) => {
    setInternList(interns => interns.filter(i => i.id !== intern.id));
    setSelectedIntern(null);
    setShowDeleteModal(false);
  }

  const handleEditIntern = (intern: Intern) => {
    setShowUpdateModal(true);
    setSelectedIntern(intern);
  }

  const handleDeleteIntern = (intern: Intern) => {
    setShowDeleteModal(true);
    setSelectedIntern(intern);
  }

  

  return (
    <div className={styles.App}>
      <Header
        onAddIntern={handleAddIntern}
      />

      <Main
        internList={internList}
        onEdit={handleEditIntern}
        onDelete={handleDeleteIntern}
      />

      {
        showRegisterModal && (
          <Modal onClose={() => setShowRegisterModal(false)} closeOnBackdrop>
            <InternForm 
              onSave={addIntern}
              title="Register User" 
            />
          </Modal>
      )}

      {
        showUpdateModal && selectedIntern && (
          <Modal onClose={() => setShowUpdateModal(false)} closeOnBackdrop>
            <InternForm 
              onSave={updateIntern}
              title="Update User" 
              intern={selectedIntern} 
            />
          </Modal>
      )}

      {
        showDeleteModal && selectedIntern && (
          <Modal onClose={() => setShowDeleteModal(false)} closeOnBackdrop>
            <div>
              <p>Are you sure you want to delete?</p>
              <div className={styles.BtnContainer}>
                <Button secondary onClick={() => setShowDeleteModal(false)}>No</Button>
                <Button primary onClick={() => deleteIntern(selectedIntern)}>Yes</Button>
              </div>
            </div>
        </Modal>
      )}
    </div>
  )
}

export default App;