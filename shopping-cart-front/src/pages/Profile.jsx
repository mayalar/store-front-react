import { useEffect, useState } from "react";
import api from "../services/api";
import Header from "../components/Header";
import "../styles/profile.css";

export default function Profile() {

    const [profile, setProfile] = useState(null);

    useEffect(() => {
        fetchProfile();
    }, []);

    async function fetchProfile() {

        try {

            const response = await api.get("/auth/me");

            setProfile(response.data);

        } catch (error) {

            console.error(error);
        }
    }

    if (!profile) {
        return <p className="loading-profile">Cargando perfil...</p>;
    }

    return (
        <>
            <Header
                showCart={false}
                showBack={true}
            />

            <div className="profile-container">

                <div className="profile-card">

                    <div className="profile-avatar">
                        {profile.name.charAt(0)}
                    </div>

                    <h1 className="profile-name">
                        {profile.name} {profile.lastname}
                    </h1>

                    <p className="profile-email">
                        {profile.email}
                    </p>

                    <div className="profile-info">

                        <div className="profile-item">
                            <span className="profile-label">
                                Dirección
                            </span>

                            <span className="profile-value">
                                {profile.address}
                            </span>
                        </div>

                        <div className="profile-item">
                            <span className="profile-label">
                                Fecha de nacimiento
                            </span>

                            <span className="profile-value">
                                {profile.birthdate}
                            </span>
                        </div>

                    </div>

                </div>

            </div>
        </>
    );
}