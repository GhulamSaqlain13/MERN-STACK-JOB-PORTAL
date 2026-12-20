import React from "react";
import { Skeleton, Box } from "@mui/material";

const MyJobCardSkeleton = () => {
    return (
        <div className="card" style={{ opacity: 0.7 }}>
            {/* Job Title */}
            <div className="sub-sec">
                <Skeleton variant="text" width={80} height={20} sx={{ display: 'inline-block', bgcolor: 'rgba(0,0,0,0.08)' }} />
                <Skeleton variant="text" width="50%" height={20} sx={{ display: 'inline-block', ml: 1, bgcolor: 'rgba(0,0,0,0.08)' }} />
            </div>

            {/* Job Niche */}
            <div className="sub-sec">
                <Skeleton variant="text" width={70} height={20} sx={{ display: 'inline-block', bgcolor: 'rgba(0,0,0,0.08)' }} />
                <Skeleton variant="text" width="45%" height={20} sx={{ display: 'inline-block', ml: 1, bgcolor: 'rgba(0,0,0,0.08)' }} />
            </div>

            {/* Salary */}
            <div className="sub-sec">
                <Skeleton variant="text" width={50} height={20} sx={{ display: 'inline-block', bgcolor: 'rgba(0,0,0,0.08)' }} />
                <Skeleton variant="text" width="30%" height={20} sx={{ display: 'inline-block', ml: 1, bgcolor: 'rgba(0,0,0,0.08)' }} />
            </div>

            {/* Location */}
            <div className="sub-sec">
                <Skeleton variant="text" width={60} height={20} sx={{ display: 'inline-block', bgcolor: 'rgba(0,0,0,0.08)' }} />
                <Skeleton variant="text" width="35%" height={20} sx={{ display: 'inline-block', ml: 1, bgcolor: 'rgba(0,0,0,0.08)' }} />
            </div>

            {/* Job Type */}
            <div className="sub-sec">
                <Skeleton variant="text" width={70} height={20} sx={{ display: 'inline-block', bgcolor: 'rgba(0,0,0,0.08)' }} />
                <Skeleton variant="text" width="25%" height={20} sx={{ display: 'inline-block', ml: 1, bgcolor: 'rgba(0,0,0,0.08)' }} />
            </div>

            {/* Company Name */}
            <div className="sub-sec">
                <Skeleton variant="text" width={100} height={20} sx={{ display: 'inline-block', bgcolor: 'rgba(0,0,0,0.08)' }} />
                <Skeleton variant="text" width="40%" height={20} sx={{ display: 'inline-block', ml: 1, bgcolor: 'rgba(0,0,0,0.08)' }} />
            </div>

            {/* Introduction */}
            <div className="sub-sec">
                <Skeleton variant="text" width={80} height={20} sx={{ bgcolor: 'rgba(0,0,0,0.08)' }} />
                <Skeleton variant="text" width="100%" height={20} sx={{ bgcolor: 'rgba(0,0,0,0.08)' }} />
                <Skeleton variant="text" width="80%" height={20} sx={{ bgcolor: 'rgba(0,0,0,0.08)' }} />
            </div>

            {/* Qualifications */}
            <div className="sub-sec">
                <Skeleton variant="text" width={90} height={20} sx={{ bgcolor: 'rgba(0,0,0,0.08)' }} />
                <Skeleton variant="text" width="100%" height={20} sx={{ bgcolor: 'rgba(0,0,0,0.08)' }} />
            </div>

            {/* Responsibilities */}
            <div className="sub-sec">
                <Skeleton variant="text" width={100} height={20} sx={{ bgcolor: 'rgba(0,0,0,0.08)' }} />
                <Skeleton variant="text" width="100%" height={20} sx={{ bgcolor: 'rgba(0,0,0,0.08)' }} />
            </div>

            {/* Button */}
            <Skeleton
                variant="rounded"
                width={120}
                height={40}
                sx={{ mt: 2, borderRadius: '8px', bgcolor: 'rgba(0,0,0,0.08)' }}
            />
        </div>
    );
};

// Grid of multiple skeleton cards
export const MyJobCardSkeletonList = ({ count = 3 }) => {
    return (
        <div className="account_components">
            <Skeleton variant="text" width={150} height={32} sx={{ mb: 2, bgcolor: 'rgba(0,0,0,0.08)' }} />
            <div className="applications_container">
                {[...Array(count)].map((_, index) => (
                    <MyJobCardSkeleton key={index} />
                ))}
            </div>
        </div>
    );
};

export default MyJobCardSkeleton;
