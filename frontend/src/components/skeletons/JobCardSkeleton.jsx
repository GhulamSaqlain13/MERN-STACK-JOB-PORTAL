import React from "react";
import { Skeleton, Box } from "@mui/material";

const JobCardSkeleton = () => {
    return (
        <article className="job-card" style={{ opacity: 0.7 }}>
            <div className="job-top">
                <Skeleton
                    variant="circular"
                    width={48}
                    height={48}
                    sx={{ bgcolor: 'rgba(0,0,0,0.08)' }}
                />
                <div className="job-info" style={{ flex: 1 }}>
                    <Skeleton
                        variant="text"
                        width="70%"
                        height={28}
                        sx={{ bgcolor: 'rgba(0,0,0,0.08)' }}
                    />
                    <Skeleton
                        variant="text"
                        width="40%"
                        height={20}
                        sx={{ bgcolor: 'rgba(0,0,0,0.08)' }}
                    />
                </div>
                <Skeleton
                    variant="circular"
                    width={32}
                    height={32}
                    sx={{ bgcolor: 'rgba(0,0,0,0.08)' }}
                />
            </div>

            <div className="job-meta">
                <Skeleton
                    variant="rounded"
                    width={100}
                    height={28}
                    sx={{ borderRadius: '20px', bgcolor: 'rgba(0,0,0,0.08)' }}
                />
                <Skeleton
                    variant="rounded"
                    width={80}
                    height={28}
                    sx={{ borderRadius: '20px', bgcolor: 'rgba(0,0,0,0.08)' }}
                />
                <Skeleton
                    variant="rounded"
                    width={70}
                    height={28}
                    sx={{ borderRadius: '20px', bgcolor: 'rgba(0,0,0,0.08)' }}
                />
            </div>

            <div className="job-foot">
                <Box>
                    <Skeleton
                        variant="text"
                        width={120}
                        height={24}
                        sx={{ bgcolor: 'rgba(0,0,0,0.08)' }}
                    />
                    <Skeleton
                        variant="text"
                        width={150}
                        height={18}
                        sx={{ bgcolor: 'rgba(0,0,0,0.08)' }}
                    />
                </Box>
                <Skeleton
                    variant="rounded"
                    width={100}
                    height={40}
                    sx={{ borderRadius: '8px', bgcolor: 'rgba(0,0,0,0.08)' }}
                />
            </div>
        </article>
    );
};

// Grid of multiple skeleton cards
export const JobCardSkeletonGrid = ({ count = 6 }) => {
    return (
        <div className="jobs-grid">
            {[...Array(count)].map((_, index) => (
                <JobCardSkeleton key={index} />
            ))}
        </div>
    );
};

export default JobCardSkeleton;
