import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
    clearAllUpdateProfileErrors,
    updatePassword,
} from "../store/slices/updateProfileSlice";
import { getUser } from "../store/slices/userSlice";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useToast } from "../context/ToastContext";



const UpdatePassword = () => {
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const { loading, error, isUpdated } = useSelector(
        (state) => state.updateProfile
    );

    const dispatch = useDispatch();
    const toast = useToast();

    const handleUpdatePassword = () => {
        const formData = new FormData();
        formData.append("oldPassword", oldPassword);
        formData.append("newPassword", newPassword);
        formData.append("confirmPassword", confirmPassword);
        dispatch(updatePassword(formData));
    }

    useEffect(() => {
        if (error) {
            toast.error(error);
            dispatch(clearAllUpdateProfileErrors());
            if (isUpdated) {
                toast.success("Password Updated");
                dispatch(getUser());
                dispatch(clearAllUpdateProfileErrors());
            }
        }
    }, [dispatch, loading, error, isUpdated]);
    return (
        <div className='account_components update_password_component'>
            <h3>Update Password</h3>
            <div>
                <label>Current Password</label>
                <div className="password-input-wrapper">
                    <input
                        type={showPassword ? "text" : "password"}
                        value={oldPassword}
                        onChange={(e) => setOldPassword(e.target.value)} />
                    <span className="eye_icon" onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <FiEyeOff /> : <FiEye />}
                    </span>
                </div>
            </div>

            <div>
                <label>New Password</label>
                <div className="password-input-wrapper">
                    <input
                        type={showPassword ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)} />
                    <span className="eye_icon" onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <FiEyeOff /> : <FiEye />}
                    </span>
                </div>
            </div>

            <div>
                <label>Confirm Password</label>
                <div className="password-input-wrapper">
                    <input
                        type={showPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)} />
                    <span className="eye_icon" onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <FiEyeOff /> : <FiEye />}
                    </span>
                </div>
            </div>

            <div className="save_change_btn_wrapper">
                <button
                    className="btn"
                    onClick={handleUpdatePassword}
                    disabled={loading}
                >
                    Update Password
                </button>
            </div>
        </div>
    )
}

export default UpdatePassword