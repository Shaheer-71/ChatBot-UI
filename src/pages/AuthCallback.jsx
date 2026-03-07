import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../services/supabase";

export default function AuthCallback() {
    const navigate = useNavigate();

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            if (session) {
                navigate("/");
            } else {
                navigate("/login");
            }
        });
    }, [navigate]);

    return (
        <div className="w-full h-full bg-[#07090d] flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="w-8 h-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full spin" />
                <p className="text-[13px] text-white/30">Signing you in...</p>
            </div>
        </div>
    );
}