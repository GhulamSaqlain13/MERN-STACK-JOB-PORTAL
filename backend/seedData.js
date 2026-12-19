import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

dotenv.config({ path: "./config/config.env" });

const seedDatabase = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URI, {
            dbName: "JOB_PORTAL_WITH_AUTOMATION"
        });
        console.log("Connected to database.");

        // Define schemas directly to avoid jwt import issues
        const userSchema = new mongoose.Schema({
            name: String,
            email: String,
            phone: Number,
            address: String,
            niches: {
                firstNiche: String,
                secondNiche: String,
                thirdNiche: String,
            },
            password: String,
            resume: {
                public_id: String,
                url: String,
            },
            coverLetter: String,
            role: String,
            createdAt: { type: Date, default: Date.now },
        });

        const jobSchema = new mongoose.Schema({
            title: String,
            jobType: String,
            location: String,
            companyName: String,
            introduction: String,
            responsibilities: String,
            qualifications: String,
            offers: String,
            salary: String,
            hiringMultipleCandidates: { type: String, default: "No" },
            personalWebsite: { title: String, url: String },
            jobNiche: String,
            newsLettersSent: { type: Boolean, default: false },
            jobPostedOn: { type: Date, default: Date.now },
            postedBy: mongoose.Schema.Types.ObjectId,
        });

        const applicationSchema = new mongoose.Schema({
            jobSeekerInfo: {
                id: mongoose.Schema.Types.ObjectId,
                name: String,
                email: String,
                phone: Number,
                address: String,
                resume: { public_id: String, url: String },
                coverLetter: String,
                role: String,
            },
            employerInfo: {
                id: mongoose.Schema.Types.ObjectId,
                role: String,
            },
            jobInfo: {
                jobId: mongoose.Schema.Types.ObjectId,
                jobTitle: String,
            },
            deletedBy: {
                jobSeeker: { type: Boolean, default: false },
                employer: { type: Boolean, default: false },
            },
        });

        // Use existing models or create new ones
        const User = mongoose.models.User || mongoose.model("User", userSchema);
        const Job = mongoose.models.Job || mongoose.model("Job", jobSchema);
        const Application = mongoose.models.Application || mongoose.model("Application", applicationSchema);

        // Clear existing data
        await User.deleteMany({});
        await Job.deleteMany({});
        await Application.deleteMany({});
        console.log("Cleared existing data.");

        // Hash password for all users
        const hashedPassword = await bcrypt.hash("password123", 10);

        // Create 5 Employers
        const employers = [
            {
                name: "John Smith",
                email: "john.smith@techcorp.com",
                phone: 3001234567,
                address: "123 Tech Street, Lahore",
                password: hashedPassword,
                role: "Employer",
            },
            {
                name: "Sarah Johnson",
                email: "sarah@designstudio.com",
                phone: 3012345678,
                address: "456 Creative Ave, Karachi",
                password: hashedPassword,
                role: "Employer",
            },
            {
                name: "Ahmed Khan",
                email: "ahmed@softwarehaus.pk",
                phone: 3023456789,
                address: "789 Innovation Blvd, Islamabad",
                password: hashedPassword,
                role: "Employer",
            },
            {
                name: "Maria Garcia",
                email: "maria@datatech.com",
                phone: 3034567890,
                address: "321 Data Lane, Rawalpindi",
                password: hashedPassword,
                role: "Employer",
            },
            {
                name: "Ali Hassan",
                email: "ali@webagency.pk",
                phone: 3045678901,
                address: "654 Web Street, Faisalabad",
                password: hashedPassword,
                role: "Employer",
            },
        ];

        // Create 5 Job Seekers
        const jobSeekers = [
            {
                name: "Fatima Zahra",
                email: "fatima.zahra@gmail.com",
                phone: 3056789012,
                address: "111 Developer Road, Lahore",
                niches: {
                    firstNiche: "MERN Stack Development",
                    secondNiche: "React Native Development",
                    thirdNiche: "Frontend Development",
                },
                password: hashedPassword,
                role: "Job Seeker",
                coverLetter: "I am a passionate full-stack developer with 3 years of experience in MERN stack. I am eager to contribute to innovative projects.",
            },
            {
                name: "Usman Tariq",
                email: "usman.tariq@gmail.com",
                phone: 3067890123,
                address: "222 Code Avenue, Karachi",
                niches: {
                    firstNiche: "Python Development",
                    secondNiche: "Machine Learning",
                    thirdNiche: "Data Science",
                },
                password: hashedPassword,
                role: "Job Seeker",
                coverLetter: "Data scientist with expertise in machine learning and Python. Looking for challenging roles in AI/ML.",
            },
            {
                name: "Ayesha Malik",
                email: "ayesha.malik@gmail.com",
                phone: 3078901234,
                address: "333 Design Street, Islamabad",
                niches: {
                    firstNiche: "UI/UX Design",
                    secondNiche: "Graphic Design",
                    thirdNiche: "Frontend Development",
                },
                password: hashedPassword,
                role: "Job Seeker",
                coverLetter: "Creative UI/UX designer with a keen eye for detail. I create user-centered designs that drive engagement.",
            },
            {
                name: "Hassan Ali",
                email: "hassan.ali@gmail.com",
                phone: 3089012345,
                address: "444 Backend Lane, Multan",
                niches: {
                    firstNiche: "Node.js Development",
                    secondNiche: "DevOps",
                    thirdNiche: "Cloud Computing",
                },
                password: hashedPassword,
                role: "Job Seeker",
                coverLetter: "Backend developer specializing in Node.js and cloud technologies. AWS certified with strong DevOps skills.",
            },
            {
                name: "Zainab Hussain",
                email: "zainab.hussain@gmail.com",
                phone: 3090123456,
                address: "555 Mobile Road, Peshawar",
                niches: {
                    firstNiche: "Flutter Development",
                    secondNiche: "React Native Development",
                    thirdNiche: "iOS Development",
                },
                password: hashedPassword,
                role: "Job Seeker",
                coverLetter: "Mobile app developer with expertise in Flutter and React Native. Published multiple apps on Play Store and App Store.",
            },
        ];

        // Insert users
        const createdEmployers = await User.insertMany(employers);
        const createdJobSeekers = await User.insertMany(jobSeekers);
        console.log("Created 10 users (5 Employers, 5 Job Seekers).");

        // Create 10 Jobs
        const jobs = [
            {
                title: "Senior MERN Stack Developer",
                jobType: "Full-time",
                location: "Lahore",
                companyName: "TechCorp Solutions",
                introduction: "Join our dynamic team building cutting-edge web applications.",
                responsibilities: "Develop and maintain web applications using MERN stack. Collaborate with cross-functional teams. Code review and mentoring junior developers.",
                qualifications: "5+ years experience with MERN stack. Strong problem-solving skills. Excellent communication.",
                offers: "Competitive salary, health insurance, remote work options, annual bonus.",
                salary: "150000-250000 PKR",
                hiringMultipleCandidates: "Yes",
                jobNiche: "MERN Stack Development",
                postedBy: createdEmployers[0]._id,
            },
            {
                title: "UI/UX Designer",
                jobType: "Full-time",
                location: "Karachi",
                companyName: "Design Studio Pro",
                introduction: "We create beautiful digital experiences for global clients.",
                responsibilities: "Design user interfaces for web and mobile apps. Conduct user research. Create wireframes and prototypes.",
                qualifications: "3+ years UI/UX experience. Proficiency in Figma, Adobe XD. Portfolio required.",
                offers: "Creative environment, flexible hours, professional development budget.",
                salary: "100000-180000 PKR",
                hiringMultipleCandidates: "No",
                jobNiche: "UI/UX Design",
                postedBy: createdEmployers[1]._id,
            },
            {
                title: "Python Developer",
                jobType: "Full-time",
                location: "Islamabad",
                companyName: "SoftwareHaus Pakistan",
                introduction: "Leading software company specializing in enterprise solutions.",
                responsibilities: "Develop backend services using Python/Django. Write clean, maintainable code. Optimize application performance.",
                qualifications: "4+ years Python experience. Knowledge of Django/Flask. Database expertise.",
                offers: "Stock options, gym membership, annual retreats.",
                salary: "120000-200000 PKR",
                hiringMultipleCandidates: "Yes",
                jobNiche: "Python Development",
                postedBy: createdEmployers[2]._id,
            },
            {
                title: "Data Scientist",
                jobType: "Full-time",
                location: "Rawalpindi",
                companyName: "DataTech Analytics",
                introduction: "Transform data into actionable insights with our innovative team.",
                responsibilities: "Build machine learning models. Analyze large datasets. Present findings to stakeholders.",
                qualifications: "MS in Data Science or related field. Experience with TensorFlow, PyTorch. Strong statistics background.",
                offers: "Research opportunities, conference attendance, competitive compensation.",
                salary: "180000-300000 PKR",
                hiringMultipleCandidates: "No",
                jobNiche: "Machine Learning",
                postedBy: createdEmployers[3]._id,
            },
            {
                title: "React Native Developer",
                jobType: "Full-time",
                location: "Faisalabad",
                companyName: "WebAgency Pakistan",
                introduction: "Building mobile experiences that users love.",
                responsibilities: "Develop cross-platform mobile apps. Integrate REST APIs. Ensure app performance and quality.",
                qualifications: "3+ years React Native experience. Published apps on stores. Strong JavaScript skills.",
                offers: "Remote-first culture, learning budget, latest MacBook.",
                salary: "130000-220000 PKR",
                hiringMultipleCandidates: "Yes",
                jobNiche: "React Native Development",
                postedBy: createdEmployers[4]._id,
            },
            {
                title: "Junior Frontend Developer",
                jobType: "Full-time",
                location: "Lahore",
                companyName: "TechCorp Solutions",
                introduction: "Great opportunity for fresh graduates to start their tech career.",
                responsibilities: "Develop responsive web pages. Work with senior developers. Learn and grow with the team.",
                qualifications: "Knowledge of HTML, CSS, JavaScript. React basics. Fresh graduates welcome.",
                offers: "Training program, mentorship, growth opportunities.",
                salary: "50000-80000 PKR",
                hiringMultipleCandidates: "Yes",
                jobNiche: "Frontend Development",
                postedBy: createdEmployers[0]._id,
            },
            {
                title: "DevOps Engineer",
                jobType: "Full-time",
                location: "Karachi",
                companyName: "Design Studio Pro",
                introduction: "Join our infrastructure team and help us scale.",
                responsibilities: "Manage CI/CD pipelines. Monitor system performance. Implement security best practices.",
                qualifications: "Experience with AWS/GCP. Docker and Kubernetes. Linux administration.",
                offers: "24/7 support rotation bonus, certifications paid, flexible schedule.",
                salary: "160000-280000 PKR",
                hiringMultipleCandidates: "No",
                jobNiche: "DevOps",
                postedBy: createdEmployers[1]._id,
            },
            {
                title: "Flutter Developer",
                jobType: "Part-time",
                location: "Islamabad",
                companyName: "SoftwareHaus Pakistan",
                introduction: "Part-time opportunity for skilled Flutter developers.",
                responsibilities: "Build beautiful mobile UIs. Implement app features. Bug fixes and improvements.",
                qualifications: "2+ years Flutter experience. Dart proficiency. UI/UX sensibility.",
                offers: "Flexible hours, remote work, project-based bonuses.",
                salary: "80000-120000 PKR",
                hiringMultipleCandidates: "No",
                jobNiche: "Flutter Development",
                postedBy: createdEmployers[2]._id,
            },
            {
                title: "Graphic Designer",
                jobType: "Full-time",
                location: "Multan",
                companyName: "DataTech Analytics",
                introduction: "Create visual content that tells our brand story.",
                responsibilities: "Design marketing materials. Create social media graphics. Maintain brand consistency.",
                qualifications: "Adobe Creative Suite proficiency. Strong portfolio. Attention to detail.",
                offers: "Creative freedom, modern office, team outings.",
                salary: "60000-100000 PKR",
                hiringMultipleCandidates: "No",
                jobNiche: "Graphic Design",
                postedBy: createdEmployers[3]._id,
            },
            {
                title: "Node.js Backend Developer",
                jobType: "Full-time",
                location: "Peshawar",
                companyName: "WebAgency Pakistan",
                introduction: "Build robust backend systems for our clients.",
                responsibilities: "Design and implement APIs. Database management. Performance optimization.",
                qualifications: "4+ years Node.js experience. MongoDB/PostgreSQL. Microservices architecture.",
                offers: "Health insurance, annual bonus, remote options.",
                salary: "140000-230000 PKR",
                hiringMultipleCandidates: "Yes",
                jobNiche: "Node.js Development",
                postedBy: createdEmployers[4]._id,
            },
        ];

        const createdJobs = await Job.insertMany(jobs);
        console.log("Created 10 jobs.");

        // Create 10 Applications
        const applications = [
            {
                jobSeekerInfo: {
                    id: createdJobSeekers[0]._id,
                    name: createdJobSeekers[0].name,
                    email: createdJobSeekers[0].email,
                    phone: createdJobSeekers[0].phone,
                    address: createdJobSeekers[0].address,
                    coverLetter: "I am excited to apply for this MERN Stack position. My experience aligns perfectly with your requirements.",
                    role: "Job Seeker",
                },
                employerInfo: {
                    id: createdEmployers[0]._id,
                    role: "Employer",
                },
                jobInfo: {
                    jobId: createdJobs[0]._id,
                    jobTitle: createdJobs[0].title,
                },
            },
            {
                jobSeekerInfo: {
                    id: createdJobSeekers[1]._id,
                    name: createdJobSeekers[1].name,
                    email: createdJobSeekers[1].email,
                    phone: createdJobSeekers[1].phone,
                    address: createdJobSeekers[1].address,
                    coverLetter: "As a Python developer with ML expertise, I would be a great fit for your team.",
                    role: "Job Seeker",
                },
                employerInfo: {
                    id: createdEmployers[2]._id,
                    role: "Employer",
                },
                jobInfo: {
                    jobId: createdJobs[2]._id,
                    jobTitle: createdJobs[2].title,
                },
            },
            {
                jobSeekerInfo: {
                    id: createdJobSeekers[1]._id,
                    name: createdJobSeekers[1].name,
                    email: createdJobSeekers[1].email,
                    phone: createdJobSeekers[1].phone,
                    address: createdJobSeekers[1].address,
                    coverLetter: "My data science background makes me an ideal candidate for this role.",
                    role: "Job Seeker",
                },
                employerInfo: {
                    id: createdEmployers[3]._id,
                    role: "Employer",
                },
                jobInfo: {
                    jobId: createdJobs[3]._id,
                    jobTitle: createdJobs[3].title,
                },
            },
            {
                jobSeekerInfo: {
                    id: createdJobSeekers[2]._id,
                    name: createdJobSeekers[2].name,
                    email: createdJobSeekers[2].email,
                    phone: createdJobSeekers[2].phone,
                    address: createdJobSeekers[2].address,
                    coverLetter: "I am passionate about creating beautiful user experiences and would love to join your design team.",
                    role: "Job Seeker",
                },
                employerInfo: {
                    id: createdEmployers[1]._id,
                    role: "Employer",
                },
                jobInfo: {
                    jobId: createdJobs[1]._id,
                    jobTitle: createdJobs[1].title,
                },
            },
            {
                jobSeekerInfo: {
                    id: createdJobSeekers[2]._id,
                    name: createdJobSeekers[2].name,
                    email: createdJobSeekers[2].email,
                    phone: createdJobSeekers[2].phone,
                    address: createdJobSeekers[2].address,
                    coverLetter: "My graphic design skills would be a valuable addition to your team.",
                    role: "Job Seeker",
                },
                employerInfo: {
                    id: createdEmployers[3]._id,
                    role: "Employer",
                },
                jobInfo: {
                    jobId: createdJobs[8]._id,
                    jobTitle: createdJobs[8].title,
                },
            },
            {
                jobSeekerInfo: {
                    id: createdJobSeekers[3]._id,
                    name: createdJobSeekers[3].name,
                    email: createdJobSeekers[3].email,
                    phone: createdJobSeekers[3].phone,
                    address: createdJobSeekers[3].address,
                    coverLetter: "I am an experienced Node.js developer ready to contribute to your backend systems.",
                    role: "Job Seeker",
                },
                employerInfo: {
                    id: createdEmployers[4]._id,
                    role: "Employer",
                },
                jobInfo: {
                    jobId: createdJobs[9]._id,
                    jobTitle: createdJobs[9].title,
                },
            },
            {
                jobSeekerInfo: {
                    id: createdJobSeekers[3]._id,
                    name: createdJobSeekers[3].name,
                    email: createdJobSeekers[3].email,
                    phone: createdJobSeekers[3].phone,
                    address: createdJobSeekers[3].address,
                    coverLetter: "My DevOps skills and AWS certification make me a perfect fit for this role.",
                    role: "Job Seeker",
                },
                employerInfo: {
                    id: createdEmployers[1]._id,
                    role: "Employer",
                },
                jobInfo: {
                    jobId: createdJobs[6]._id,
                    jobTitle: createdJobs[6].title,
                },
            },
            {
                jobSeekerInfo: {
                    id: createdJobSeekers[4]._id,
                    name: createdJobSeekers[4].name,
                    email: createdJobSeekers[4].email,
                    phone: createdJobSeekers[4].phone,
                    address: createdJobSeekers[4].address,
                    coverLetter: "I have published multiple Flutter apps and would love to work on your mobile projects.",
                    role: "Job Seeker",
                },
                employerInfo: {
                    id: createdEmployers[2]._id,
                    role: "Employer",
                },
                jobInfo: {
                    jobId: createdJobs[7]._id,
                    jobTitle: createdJobs[7].title,
                },
            },
            {
                jobSeekerInfo: {
                    id: createdJobSeekers[4]._id,
                    name: createdJobSeekers[4].name,
                    email: createdJobSeekers[4].email,
                    phone: createdJobSeekers[4].phone,
                    address: createdJobSeekers[4].address,
                    coverLetter: "My React Native expertise aligns perfectly with this position.",
                    role: "Job Seeker",
                },
                employerInfo: {
                    id: createdEmployers[4]._id,
                    role: "Employer",
                },
                jobInfo: {
                    jobId: createdJobs[4]._id,
                    jobTitle: createdJobs[4].title,
                },
            },
            {
                jobSeekerInfo: {
                    id: createdJobSeekers[0]._id,
                    name: createdJobSeekers[0].name,
                    email: createdJobSeekers[0].email,
                    phone: createdJobSeekers[0].phone,
                    address: createdJobSeekers[0].address,
                    coverLetter: "I would love to mentor junior developers while contributing to your frontend team.",
                    role: "Job Seeker",
                },
                employerInfo: {
                    id: createdEmployers[0]._id,
                    role: "Employer",
                },
                jobInfo: {
                    jobId: createdJobs[5]._id,
                    jobTitle: createdJobs[5].title,
                },
            },
        ];

        await Application.insertMany(applications);
        console.log("Created 10 applications.");

        console.log("\n✅ Database seeded successfully!");
        console.log("\n📊 Summary:");
        console.log("   - 5 Employers");
        console.log("   - 5 Job Seekers");
        console.log("   - 10 Jobs");
        console.log("   - 10 Applications");
        console.log("\n🔑 All users password: password123");

        process.exit(0);
    } catch (error) {
        console.error("Error seeding database:", error);
        process.exit(1);
    }
};

seedDatabase();
