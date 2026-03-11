import './App.css';
import { useEffect, useState } from 'react';
import useEnfant from './data/database';
function App() {
  const {enfant,addEnfant,updateEnfant,deleteEnfant} = useEnfant();
  const [enfants,setEnfants] = useState([]);
  const [showForm,setShowForm] = useState(false);
  const [up,setUp] = useState(false);
  const [idDel,setIdDel] = useState(false)
  const [idEnfant,setIdEnfant] = useState('')
  const [update,setUpdate] = useState([]);
  const [showSupr,setShowSupr] = useState(false);
  const [form,setForm] = useState({
        nom:'',
        prenom:'',
        classe:'',
        niveau:'',
        annee:'',
        date:'',
        email:''
  });
  useEffect(()=>{
   if(enfant){setEnfants(enfant)};
  },[enfant])
  const hendleAdd =()=>{
        addEnfant(form);
        setEnfants([...enfants,form]);

  }
  const hendleUpdate =(id,oneEnfant)=>{
        setUp(true)
        setShowForm(true)
        setUpdate({
            nom:oneEnfant.nom,
            prenom:oneEnfant.prenom,
            classe:oneEnfant.classe,
            niveau:oneEnfant.niveau,
            annee:oneEnfant.annee,
            date:oneEnfant.date,
            email:oneEnfant.email
        });
        setIdEnfant(id);

  }
  const saveUpdate =()=>{
        setEnfants(enfants.map((e)=> e.id ===idEnfant? update:e));
        updateEnfant(idEnfant,update)
        setShowForm(false);
  }
  const hendleDelete =(id)=>{
        setIdDel(id);
        setShowSupr(true);
  }
  const okDelete =()=>{
        deleteEnfant(idDel);
        setEnfants(enfants.filter((e)=>e.id !== idDel));
        setShowSupr(false)
  }
  return (
    <div className="App">
         <button style={{alignSelf:'start', margin:' 0 0 10px 90px',width:'100px',height:'30px',
                      border:'none',background:'rgb(178, 226, 233)',borderRadius:'10px',
                      cursor:'pointer'
         }}    
         onClick={()=>{setShowForm(true);setUp(false)}}>+ Ajouter</button>
         <table border="1">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Prenom</th>
              <th>Classe</th>
              <th>Niveau</th>
              <th>Année</th>
              <th>Date Naissence</th> 
              <th>Email de Parent</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {enfants.length === 0 ?(<tr>
              <td>
                <div>
                  <p>Aucun livre trouvé</p>
                </div>
              </td>
            </tr> ):
              (enfants?.map((b)=><tr key={b.id} >
                <td><strong>{b.nom}</strong></td>
                <td>{b.prenom}</td>
                <td>{b.classe}</td>
                <td> {b.niveau}</td>
                <td>{b.annee} </td>
                <td>{b.date} </td>
                <td>{b.email} </td>
                <td>
                  <div className="action">
                    <button   onClick={()=> hendleUpdate(b.id,b)}  >✏️</button>
                    <button   onClick={()=> hendleDelete(b.id)}>🗑️</button>
                  </div>
                </td>
              </tr>))}
           </tbody>
        </table>
        <div>
        {showForm&&<div className="form"  >
          <div className="form-info"  >
            <div className="form-info-h">
              <h3>{up?'Update':'Ajouter'} les Enfants</h3>
              <button className="btn-close" onClick={()=> setShowForm(false)} >✕</button>
            </div>
            <div className='form-group'>
              
                <label> Nom</label>
                <input placeholder='Nom ' type="text" value={up?update.nom:form.nom} 
                onChange={(e)=>up?setUpdate({...update,nom:e.target.value}):setForm({...form,nom:e.target.value})} />
              
                <label> Prenom</label>
                <input placeholder='Prenom' type="text"  value={up?update.prenom:form.prenom} 
                onChange={(e)=>up?setUpdate({...update,prenom:e.target.value}):setForm({...form,prenom:e.target.value})}/>
               
                <label> Classe</label>
                <input placeholder='Classe' type="text" value={up?update.classe:form.classe} 
                onChange={(e)=>up?setUpdate({...update,classe:e.target.value}):setForm({...form,classe:e.target.value})} />
               
                <label>Niveau</label>
                <input placeholder='Niveau' type='text' value={up?update.niveau:form.niveau} 
                onChange={(e)=>up?setUpdate({...update,niveau:e.target.value}):setForm({...form,niveau:e.target.value})}/> 
               
                <label>Annee</label>
                <input placeholder='Annee' type="text"   value={up?update.annee:form.annee} 
                onChange={(e)=>up?setUpdate({...update,annee:e.target.value}):setForm({...form,annee:e.target.value})} />
              
                <label>Date</label>
                <input placeholder='Date de Naissence' type="date"   value={up?update.date:form.date} 
                onChange={(e)=>up?setUpdate({...update,date:e.target.value}):setForm({...form,date:e.target.value})} />
              
                <label>Email</label>
                <input placeholder='Email de Parent ex: example@gmail.com' type="email"    value={up?update.email:form.email} 
                onChange={(e)=>up?setUpdate({...update,email:e.target.value}):setForm({...form,email:e.target.value})}/>
               
              <div className="form-info-btn">
                <button className="btn" onClick={()=> setShowForm(false)} >Annuler</button>
                <button className="btn" onClick={()=>{if(up){saveUpdate()}else{hendleAdd()}}} >{up?'update':'ajoutre'}</button>
              </div>
            </div>
          </div>
        </div>} 
        
        {showSupr&&<div className="form">
          <div className="form-supprime" >
            <div className="form-info-h">
              <h3>Supprimer L'enfant</h3>
              <button className="btn-close" onClick={()=> setShowSupr(false)}  >✕</button>
            </div>
            <p className="confirm-txt">Supprimer ? Cette action est irréversible.</p>
            <div className="form-info-btn">
              <button className="btn" onClick={()=> setShowSupr(false)}  >Annuler</button>
              <button className="btn" onClick={okDelete} >Supprimer</button>
            </div>
          </div>
        </div> }
      </div>
    </div>
  );
}

export default App;
