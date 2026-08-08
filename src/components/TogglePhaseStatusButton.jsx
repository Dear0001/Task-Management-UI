'use client'
import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';
import { updatePhaseStatusAction } from '@/action/phaseStatusAction';

const TogglePhaseStatusButton = ({ phaseId, status }) => {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const isClosed = status === 'CLOSED';

    const handleToggle = async () => {
        if (loading) return;
        setLoading(true);
        try {
            const nextStatus = isClosed ? 'OPEN' : 'CLOSED';
            const res = await updatePhaseStatusAction(phaseId, nextStatus);
            if (res?.code === 200) {
                toast.success(isClosed ? 'Phase reopened for bug reports.' : 'Phase closed to new bug reports.');
                router.refresh();
            } else {
                toast.error(res?.detail || 'Failed to update phase status.');
            }
        } catch (error) {
            console.error('Error updating phase status:', error);
            toast.error('Failed to update phase status.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            type="button"
            onClick={handleToggle}
            disabled={loading}
            className="w-[98px] text-paragraph14_medium text-white bg-primary rounded-[50px]"
        >
            {loading ? '...' : isClosed ? 'Reopen' : 'Close'}
        </button>
    );
};

export default TogglePhaseStatusButton;
