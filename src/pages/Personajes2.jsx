import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
const API = 'https://dragonball-api.com/api/characters?page=1&limit=100';

const Personajes2 = () => {
    const [datos, setDatos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const getDatos = async () => {
        try {
            const response = await fetch(API);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            console.log('estos son los datos')
            console.log(data)
            setDatos(data.items);
            setLoading(false);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    useEffect(() => {
        getDatos();
    }, []);

    if (loading) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p>Cargando Personajes...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-5 text-danger">
                <h4>Error al cargar los Personajes</h4>
                <p>{error}</p>
            </div>
        );
    }

    return (
        <div className='container'>
            <h4 className='text-center py-4'>Personajes 2({datos.length})</h4>
            <div className='row'>
                {datos.map((item) => (
                    <div className='col-md-3'>
                    <div className='card mb-4 text-center'>
                        <p>
                            <img src={item.image} width={150} alt="img" />
                        </p>
                        <span className='fs-1 text-primary'>{item.name}</span> <span className='fs-5'>Raza: {item.race}</span> <span className='fw-bold text-danger'>{item.ki}</span>
                        <hr />
                    </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Personajes2