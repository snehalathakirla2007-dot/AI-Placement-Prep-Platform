const mongoose = require("mongoose");
require("dotenv").config();

const CoreSubject = require("./models/CoreSubject");

const subjects = [

    // =====================================================
    // OOPS
    // =====================================================

    {
        subject: "OOPS",

        topics: [

            {
                name: "Classes and Objects",

                videoUrl:
                    "https://www.youtube.com/results?search_query=java+classes+and+objects",

                notes:
                    "A class is a blueprint that defines data and methods. An object is an instance of a class.",

                notesUrl:
                    "https://www.geeksforgeeks.org/java/classes-objects-java/",

                questions: [
                    "What is a class?",
                    "What is an object?",
                    "What is the difference between class and object?",
                    "How do you create an object in Java?"
                ]
            },

            {
                name: "Inheritance",

                videoUrl:
                    "https://www.youtube.com/results?search_query=java+inheritance",

                notes:
                    "Inheritance allows a child class to acquire properties and methods from a parent class. It improves code reusability.",

                notesUrl:
                    "https://www.geeksforgeeks.org/java/inheritance-in-java/",

                questions: [
                    "What is inheritance?",
                    "What are the types of inheritance?",
                    "What is the use of inheritance?",
                    "Does Java support multiple inheritance using classes?"
                ]
            },

            {
                name: "Polymorphism",

                videoUrl:
                    "https://www.youtube.com/results?search_query=java+polymorphism",

                notes:
                    "Polymorphism means one entity can take many forms. In Java, it is mainly achieved using method overloading and method overriding.",

                notesUrl:
                    "https://www.geeksforgeeks.org/java/polymorphism-in-java/",

                questions: [
                    "What is polymorphism?",
                    "What is method overloading?",
                    "What is method overriding?",
                    "Difference between compile-time and runtime polymorphism?"
                ]
            },

            {
                name: "Encapsulation",

                videoUrl:
                    "https://www.youtube.com/results?search_query=java+encapsulation",

                notes:
                    "Encapsulation combines data and methods into a single unit and protects data using access control such as private variables and public getters and setters.",

                notesUrl:
                    "https://www.geeksforgeeks.org/java/encapsulation-in-java/",

                questions: [
                    "What is encapsulation?",
                    "Why are variables made private?",
                    "Why are getters and setters used?",
                    "What are the advantages of encapsulation?"
                ]
            },

            {
                name: "Abstraction",

                videoUrl:
                    "https://www.youtube.com/results?search_query=java+abstraction",

                notes:
                    "Abstraction hides implementation details and exposes only the essential functionality. Java provides abstract classes and interfaces.",

                notesUrl:
                    "https://www.geeksforgeeks.org/java/abstraction-in-java-2/",

                questions: [
                    "What is abstraction?",
                    "How is abstraction achieved in Java?",
                    "What is an abstract class?",
                    "What is an interface?",
                    "Difference between abstraction and encapsulation?"
                ]
            }
        ]
    },


    // =====================================================
    // DBMS
    // =====================================================

    {
        subject: "DBMS",

        topics: [

            {
                name: "DBMS Basics",

                videoUrl:
                    "https://www.youtube.com/results?search_query=DBMS+basics+for+beginners",

                notes:
                    "DBMS is software used to store, organize, retrieve and manage data in databases. It provides controlled access to data.",

                notesUrl:
                    "https://www.geeksforgeeks.org/dbms/dbms/",

                questions: [
                    "What is DBMS?",
                    "What are the advantages of DBMS?",
                    "What is the difference between DBMS and file system?",
                    "What is a database?"
                ]
            },

            {
                name: "Normalization",

                videoUrl:
                    "https://www.youtube.com/results?search_query=DBMS+normalization",

                notes:
                    "Normalization organizes database tables to reduce data redundancy and improve data consistency.",

                notesUrl:
                    "https://www.geeksforgeeks.org/dbms/normalization-in-dbms/",

                questions: [
                    "What is normalization?",
                    "What is 1NF?",
                    "What is 2NF?",
                    "What is 3NF?",
                    "Why is normalization required?"
                ]
            },

            {
                name: "Transactions",

                videoUrl:
                    "https://www.youtube.com/results?search_query=DBMS+transactions+ACID",

                notes:
                    "A transaction is a logical unit of database work. Transactions help maintain database consistency and reliability.",

                notesUrl:
                    "https://www.geeksforgeeks.org/dbms/transaction-in-dbms/",

                questions: [
                    "What is a transaction?",
                    "What are ACID properties?",
                    "What is COMMIT?",
                    "What is ROLLBACK?"
                ]
            },

            {
                name: "Indexing",

                videoUrl:
                    "https://www.youtube.com/results?search_query=DBMS+indexing",

                notes:
                    "Database indexing improves data retrieval speed by allowing the DBMS to locate records without scanning every row.",

                notesUrl:
                    "https://www.geeksforgeeks.org/dbms/indexing-in-databases-set-1/",

                questions: [
                    "What is indexing?",
                    "Why is indexing used?",
                    "What are the advantages of indexing?",
                    "What are the disadvantages of indexing?"
                ]
            }
        ]
    },


    // =====================================================
    // OPERATING SYSTEMS
    // =====================================================

    {
        subject: "Operating Systems",

        topics: [

            {
                name: "Process Management",

                videoUrl:
                    "https://www.youtube.com/results?search_query=operating+system+process+management",

                notes:
                    "Process management deals with creating, scheduling, executing and terminating processes in an operating system.",

                notesUrl:
                    "https://www.geeksforgeeks.org/operating-systems/introduction-of-process-management/",

                questions: [
                    "What is a process?",
                    "What is process management?",
                    "Difference between process and program?",
                    "What is process scheduling?"
                ]
            },

            {
                name: "CPU Scheduling",

                videoUrl:
                    "https://www.youtube.com/results?search_query=OS+CPU+scheduling+FCFS+SJF+Round+Robin",

                notes:
                    "CPU scheduling decides which ready process should get the CPU. Common algorithms include FCFS, SJF, Priority Scheduling and Round Robin.",

                notesUrl:
                    "https://www.geeksforgeeks.org/operating-systems/cpu-scheduling-in-operating-systems/",

                questions: [
                    "What is CPU scheduling?",
                    "Explain FCFS.",
                    "Explain SJF.",
                    "Explain Round Robin.",
                    "What is context switching?"
                ]
            },

            {
                name: "Deadlocks",

                videoUrl:
                    "https://www.youtube.com/results?search_query=OS+deadlock+operating+system",

                notes:
                    "Deadlock occurs when processes wait indefinitely for resources held by one another. Four necessary conditions are mutual exclusion, hold and wait, no preemption and circular wait.",

                notesUrl:
                    "https://www.geeksforgeeks.org/operating-systems/introduction-of-deadlock-in-operating-system/",

                questions: [
                    "What is deadlock?",
                    "What are the four necessary conditions for deadlock?",
                    "How can deadlock be prevented?",
                    "What is deadlock avoidance?",
                    "What is Banker's algorithm?"
                ]
            },

            {
                name: "Memory Management",

                videoUrl:
                    "https://www.youtube.com/results?search_query=OS+memory+management+paging+segmentation",

                notes:
                    "Memory management handles allocation and deallocation of memory for processes. Important concepts include paging, segmentation and virtual memory.",

                notesUrl:
                    "https://www.geeksforgeeks.org/operating-systems/memory-management-in-operating-system/",

                questions: [
                    "What is memory management?",
                    "What is paging?",
                    "What is segmentation?",
                    "What is virtual memory?",
                    "What is fragmentation?"
                ]
            }
        ]
    },


    // =====================================================
    // COMPUTER NETWORKS
    // =====================================================

    {
        subject: "Computer Networks",

        topics: [

            {
                name: "OSI Model",

                videoUrl:
                    "https://www.youtube.com/results?search_query=OSI+model+computer+networks",

                notes:
                    "The OSI model divides network communication into seven layers: Physical, Data Link, Network, Transport, Session, Presentation and Application.",

                notesUrl:
                    "https://www.geeksforgeeks.org/computer-networks/osi-model-full-form-in-computer-networking/",

                questions: [
                    "What is the OSI model?",
                    "Name all seven layers.",
                    "What is the function of the Network layer?",
                    "What is the function of the Transport layer?"
                ]
            },

            {
                name: "TCP and UDP",

                videoUrl:
                    "https://www.youtube.com/results?search_query=TCP+vs+UDP+computer+networks",

                notes:
                    "TCP is connection-oriented and provides reliable ordered delivery. UDP is connectionless and provides faster communication without guaranteeing delivery.",

                notesUrl:
                    "https://www.geeksforgeeks.org/computer-networks/tcp-and-udp-in-transport-layer/",

                questions: [
                    "What is TCP?",
                    "What is UDP?",
                    "Difference between TCP and UDP?",
                    "Why is TCP reliable?",
                    "Where is UDP preferred?"
                ]
            },

            {
                name: "IP Addressing",

                videoUrl:
                    "https://www.youtube.com/results?search_query=IP+addressing+computer+networks",

                notes:
                    "An IP address identifies a device on a network. IPv4 uses 32-bit addresses while IPv6 uses 128-bit addresses.",

                notesUrl:
                    "https://www.geeksforgeeks.org/computer-networks/ip-addressing-classless-addressing/",

                questions: [
                    "What is an IP address?",
                    "What is IPv4?",
                    "What is IPv6?",
                    "Difference between IPv4 and IPv6?",
                    "What is a subnet mask?"
                ]
            },

            {
                name: "HTTP and HTTPS",

                videoUrl:
                    "https://www.youtube.com/results?search_query=HTTP+vs+HTTPS+computer+networks",

                notes:
                    "HTTP is used for communication between web clients and servers. HTTPS uses TLS encryption to provide more secure communication.",

                notesUrl:
                    "https://www.geeksforgeeks.org/computer-networks/difference-between-http-and-https-2/",

                questions: [
                    "What is HTTP?",
                    "What is HTTPS?",
                    "Difference between HTTP and HTTPS?",
                    "Which port does HTTP use?",
                    "Which port does HTTPS use?"
                ]
            }
        ]
    },


    // =====================================================
    // SQL
    // =====================================================

    {
        subject: "SQL",

        topics: [

            {
                name: "SELECT Queries",

                videoUrl:
                    "https://www.youtube.com/results?search_query=SQL+SELECT+queries+for+beginners",

                notes:
                    "SELECT is used to retrieve data from one or more database tables.",

                notesUrl:
                    "https://www.geeksforgeeks.org/sql-select-query/",

                questions: [
                    "What is SELECT?",
                    "How do you select specific columns?",
                    "What is SELECT *?",
                    "What is DISTINCT?"
                ]
            },

            {
                name: "WHERE and ORDER BY",

                videoUrl:
                    "https://www.youtube.com/results?search_query=SQL+WHERE+ORDER+BY",

                notes:
                    "WHERE filters rows based on a condition. ORDER BY sorts the result in ascending or descending order.",

                notesUrl:
                    "https://www.geeksforgeeks.org/sql/sql-where-clause/",

                questions: [
                    "What is WHERE?",
                    "What is ORDER BY?",
                    "How do you sort in descending order?",
                    "Difference between WHERE and HAVING?"
                ]
            },

            {
                name: "Joins",

                videoUrl:
                    "https://www.youtube.com/results?search_query=SQL+joins+INNER+LEFT+RIGHT",

                notes:
                    "Joins combine data from multiple tables using related columns. Common joins include INNER JOIN, LEFT JOIN, RIGHT JOIN and FULL JOIN.",

                notesUrl:
                    "https://www.geeksforgeeks.org/sql/sql-join-clause/",

                questions: [
                    "What is a JOIN?",
                    "Explain INNER JOIN.",
                    "Explain LEFT JOIN.",
                    "Explain RIGHT JOIN.",
                    "Difference between INNER JOIN and LEFT JOIN?"
                ]
            },

            {
                name: "GROUP BY and HAVING",

                videoUrl:
                    "https://www.youtube.com/results?search_query=SQL+GROUP+BY+HAVING",

                notes:
                    "GROUP BY groups rows having the same values. HAVING filters the groups created by GROUP BY.",

                notesUrl:
                    "https://www.geeksforgeeks.org/sql/sql-group-by/",

                questions: [
                    "What is GROUP BY?",
                    "What is HAVING?",
                    "Difference between WHERE and HAVING?",
                    "Can HAVING be used without GROUP BY?"
                ]
            }
        ]
    }

];


// =====================================================
// INSERT DATA INTO MONGODB
// =====================================================

async function seedDatabase() {

    try {

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");

        // Remove old core subject data
        await CoreSubject.deleteMany({});

        // Insert updated data
        await CoreSubject.insertMany(subjects);

        console.log("Core subjects inserted successfully!");

        process.exit(0);

    } catch (error) {

        console.error("SEED ERROR:", error);

        process.exit(1);
    }
}

seedDatabase();