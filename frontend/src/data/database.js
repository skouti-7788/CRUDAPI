import { useState,useEffect } from "react";
import axios from 'axios';
const api = 'http://127.0.0.1:8000/api/enfant';
export default function useEnfant(){
    const [enfant,setEnfant] = useState([]);
    useEffect(()=>{
    //aficher
    const aficher = async ()=>{
          try{
          const response = await axios.get(api);
          setEnfant(response.data);
          }catch(error){
            console.log(error)
      }
    }
    
      aficher();
    },[]);    
    // ajouter 
    const addEnfant = async(form)=>{
      try{
          const response = await axios.post(api,form);
          setEnfant([...enfant,response.data]);
          }catch(error){
            console.log(error)
            console.log(error.response.data);
      }
    }
    // update
    const updateEnfant = async(id,form)=>{
      try{
          const response = await axios.put(`${api}/${id}`,form);
          setEnfant(enfant.map((e)=>e.id === id? response.data:e));
      }catch(error){
            console.log(error)
      }
    }
    //delete
    const deleteEnfant = async (id)=>{
      try{
           await axios.delete(`${api}/${id}`);
          setEnfant(enfant.filter((e)=>e.id !== id));
      }catch(error){
            console.log(error)
      }
    }
    return {enfant,addEnfant,updateEnfant,deleteEnfant};
}