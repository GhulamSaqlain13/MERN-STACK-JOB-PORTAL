import React from "react";
import { Skeleton, Box } from "@mui/material";

const ApplicationCardSkeleton = () => {
    return (
        <div className="card" style={{ opacity: 0.7 }}>
            {/* Job Title */}
            <div className="sub-sec">
                <Skeleton variant="text" width={80} height={20} sx={{ display: 'inline-block', bgcolor: 'rgba(0,0,0,0.08)' }} />
                <Skeleton variant="text" width="60%" height={20} sx={{ display: 'inline-block', ml: 1, bgcolor: 'rgba(0,0,0,0.08)' }} />
            </div>

            {/* Name */}
            <div className="sub-sec">
                <Skeleton variant="text" width={50} height={20} sx={{ display: 'inline-block', bgcolor: 'rgba(0,0,0,0.08)' }} />
                <Skeleton variant="text" width="40%" height={20} sx={{ display: 'inline-block', ml: 1, bgcolor: 'rgba(0,0,0,0.08)' }} />
            </div>

            {/* Email */}
            <div className="sub-sec">
                <Skeleton variant="text" width={50} height={20} sx={{ display: 'inline-block', bgcolor: 'rgba(0,0,0,0.08)' }} />
                <Skeleton variant="text" width="55%" height={20} sx={{ display: 'inline-block', ml: 1, bgcolor: 'rgba(0,0,0,0.08)' }} />
            </div>

            {/* Phone */}
            <div className="sub-sec">
                <Skeleton variant="text" width={50} height={20} sx={{ display: 'inline-block', bgcolor: 'rgba(0,0,0,0.08)' }} />
                <Skeleton variant="text" width="35%" height={20} sx={{ display: 'inline-block', ml: 1, bgcolor: 'rgba(0,0,0,0.08)' }} />
            </div>

            {/* Address */}
            <div className="sub-sec">
                <Skeleton variant="text" width={60} height={20} sx={{ display: 'inline-block', bgcolor: 'rgba(0,0,0,0.08)' }} />
                <Skeleton variant="text" width="70%" height={20} sx={{ display: 'inline-block', ml: 1, bgcolor: 'rgba(0,0,0,0.08)' }} />
            </div>

            {/* Cover Letter */}
            <div className="sub-sec">
                <Skeleton variant="text" width={80} height={20} sx={{ bgcolor: 'rgba(0,0,0,0.08)' }} />
                <Skeleton
                    variant="rounded"
                    width="100%"
                    height={100}
                    sx={{ mt: 1, bgcolor: 'rgba(0,0,0,0.08)' }}
                />
            </div>

            {/* Buttons */}
            <Box className="btn-wrapper" sx={{ display: 'flex', gap: 2, mt: 2 }}>
                <Skeleton
                    variant="rounded"
                    width={140}
                    height={40}
                    sx={{ borderRadius: '8px', bgcolor: 'rgba(0,0,0,0.08)' }}
                />
                <Skeleton
                    variant="rounded"
                    width={120}
                    height={40}
                    sx={{ borderRadius: '8px', bgcolor: 'rgba(0,0,0,0.08)' }}
                />
            </Box>
        </div>
    );
};

// Grid of multiple skeleton cards
export const ApplicationCardSkeletonList = ({ count = 3 }) => {
    return (
        <div className="account_components">
            <Skeleton variant="text" width={300} height={32} sx={{ mb: 2, bgcolor: 'rgba(0,0,0,0.08)' }} />
            <div className="applications_container">
                {[...Array(count)].map((_, index) => (
                    <ApplicationCardSkeleton key={index} />
                ))}
            </div>
        </div>
    );
};

export default ApplicationCardSkeleton;
