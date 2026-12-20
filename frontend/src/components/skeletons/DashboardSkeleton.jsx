import React from "react";
import { Skeleton, Box } from "@mui/material";

// Full page loading skeleton for dashboard
export const DashboardPageSkeleton = () => {
    return (
        <section
            style={{
                minHeight: "525px",
                display: "flex",
                flexDirection: "column",
                gap: "24px",
                padding: "24px"
            }}
        >
            {/* Header skeleton */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Skeleton variant="text" width={200} height={40} sx={{ bgcolor: 'rgba(0,0,0,0.08)' }} />
                <Skeleton variant="circular" width={48} height={48} sx={{ bgcolor: 'rgba(0,0,0,0.08)' }} />
            </Box>

            {/* Stats cards */}
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                {[1, 2, 3].map((i) => (
                    <Skeleton
                        key={i}
                        variant="rounded"
                        width={200}
                        height={100}
                        sx={{ borderRadius: '12px', flex: '1 1 200px', bgcolor: 'rgba(0,0,0,0.08)' }}
                    />
                ))}
            </Box>

            {/* Main content */}
            <Skeleton
                variant="rounded"
                width="100%"
                height={300}
                sx={{ borderRadius: '12px', bgcolor: 'rgba(0,0,0,0.08)' }}
            />
        </section>
    );
};

// Table skeleton for dashboard tables
export const DashboardTableSkeleton = ({ rows = 5 }) => {
    return (
        <div className="dash-table-wrap" style={{ opacity: 0.7 }}>
            <table className="dash-table" style={{ width: '100%' }}>
                <thead>
                    <tr>
                        <th><Skeleton variant="text" width={100} height={20} sx={{ bgcolor: 'rgba(0,0,0,0.08)' }} /></th>
                        <th><Skeleton variant="text" width={80} height={20} sx={{ bgcolor: 'rgba(0,0,0,0.08)' }} /></th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {[...Array(rows)].map((_, index) => (
                        <tr key={index}>
                            <td>
                                <Box className="dash-job-cell" sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                    <Skeleton variant="circular" width={40} height={40} sx={{ bgcolor: 'rgba(0,0,0,0.08)' }} />
                                    <Box>
                                        <Skeleton variant="text" width={150} height={20} sx={{ bgcolor: 'rgba(0,0,0,0.08)' }} />
                                        <Skeleton variant="text" width={100} height={16} sx={{ bgcolor: 'rgba(0,0,0,0.08)' }} />
                                    </Box>
                                </Box>
                            </td>
                            <td>
                                <Skeleton variant="text" width={80} height={20} sx={{ bgcolor: 'rgba(0,0,0,0.08)' }} />
                            </td>
                            <td style={{ textAlign: "right" }}>
                                <Skeleton variant="circular" width={32} height={32} sx={{ bgcolor: 'rgba(0,0,0,0.08)' }} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

// Application list skeleton for job seeker view
export const DashboardAppListSkeleton = ({ count = 3 }) => {
    return (
        <div className="dash-app-list" style={{ opacity: 0.7 }}>
            {[...Array(count)].map((_, index) => (
                <article key={index} className="dash-app" style={{ padding: '16px', marginBottom: '12px', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '12px' }}>
                    <Box className="dash-app-head" sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Skeleton variant="circular" width={48} height={48} sx={{ bgcolor: 'rgba(0,0,0,0.08)' }} />
                        <Box sx={{ flex: 1 }}>
                            <Skeleton variant="text" width="60%" height={24} sx={{ bgcolor: 'rgba(0,0,0,0.08)' }} />
                            <Skeleton variant="text" width="40%" height={18} sx={{ bgcolor: 'rgba(0,0,0,0.08)' }} />
                        </Box>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                            <Skeleton variant="rounded" width={80} height={28} sx={{ borderRadius: '14px', bgcolor: 'rgba(0,0,0,0.08)' }} />
                            <Skeleton variant="circular" width={32} height={32} sx={{ bgcolor: 'rgba(0,0,0,0.08)' }} />
                        </Box>
                    </Box>
                </article>
            ))}
        </div>
    );
};

export default DashboardPageSkeleton;
