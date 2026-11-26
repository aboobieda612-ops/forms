'use client'
import React, { useEffect, useState } from 'react'
import HeaderPage from './HeaderPage';
import HeaderForm from './HeaderForm';
import BodyForm from './BodyForm';
import FooterForm from './FooterForm';
import { UserContractResponse } from '../types/user.types';
import { userService } from '../features/user.services';

export default function ContractForm() {
    const [userContract, setUserContract] = useState<UserContractResponse['data']>();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        userService
            .getUser('1')
            .then((res) => setUserContract(res.data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;


    return (
        <form action="" className="w-full max-w-2xl px-6 pt-4 main-form">
            <HeaderPage headerImage='/logo.png' direction={userContract?.orgLevel1} />
            <HeaderForm titleForm='تعاقد عمل' idSlef={userContract?.selfId} idCotract={userContract?.formNumber} />
            <BodyForm formData={userContract} />
            <FooterForm additionDate={userContract?.additionDate} withBorder />
        </form>
    )
}
