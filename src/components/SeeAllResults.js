import React from 'react';
import { useLocation } from 'react-router-dom';

export default function SeeAllResults() {

    const location = useLocation();
    const { insertId } = location.state || { insertId: "No ID Available" };
    console.log("InsertId:", insertId);

    return (
        <div>
            SeeAllResults page Works
            InsertId: {insertId}
        </div>
    )
}
