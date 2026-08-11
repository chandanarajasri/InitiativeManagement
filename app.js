let web3;
let contract;
let account;

let barChart;

const contractAddress = "0x505f5e00167B8824Cd104e9132D1B596639640fC";
const abi = [
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_id",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "_purpose",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "_amount",
				"type": "uint256"
			}
		],
		"name": "addExpense",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_id",
				"type": "uint256"
			}
		],
		"name": "contribute",
		"outputs": [],
		"stateMutability": "payable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_name",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_desc",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_category",
				"type": "string"
			}
		],
		"name": "createInitiative",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_id",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "_name",
				"type": "string"
			}
		],
		"name": "joinInitiative",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "expenses",
		"outputs": [
			{
				"internalType": "string",
				"name": "purpose",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_id",
				"type": "uint256"
			}
		],
		"name": "getExpenses",
		"outputs": [
			{
				"components": [
					{
						"internalType": "string",
						"name": "purpose",
						"type": "string"
					},
					{
						"internalType": "uint256",
						"name": "amount",
						"type": "uint256"
					}
				],
				"internalType": "struct InitiativeManager.Expense[]",
				"name": "",
				"type": "tuple[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_id",
				"type": "uint256"
			}
		],
		"name": "getInitiative",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "initiativeCount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "initiatives",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "id",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "name",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "description",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "category",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "totalFunding",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "participantCount",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "creator",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "participants",
		"outputs": [
			{
				"internalType": "address",
				"name": "user",
				"type": "address"
			},
			{
				"internalType": "string",
				"name": "name",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
]
// CONNECT WALLET
document.getElementById("connectBtn").onclick = async () => {
    try {
        if (!window.ethereum) {
            alert("Please install MetaMask!");
            return;
        }

        web3 = new Web3(window.ethereum);
        const accounts = await window.ethereum.request({
            method: "eth_requestAccounts"
        });

        account = accounts[0];

        // Initialize contract
        contract = new web3.eth.Contract(abi, contractAddress);

        // Hide login screen
        document.getElementById("loginScreen").style.display = "none";

        // Show app
        document.getElementById("appContent").style.display = "block";

        loadData();

    } catch (err) {
        console.error(err);
        alert("Wallet connection failed");
    }
};

// CREATE INITIATIVE
async function createInitiative() {
    try {
        const name = document.getElementById("name").value;
        const desc = document.getElementById("desc").value;
        const category = document.getElementById("category").value;

        if (!name || !desc || !category) {
            alert("Fill all fields");
            return;
        }

        await contract.methods.createInitiative(name, desc, category)
            .send({ from: account });

        alert("✅ Initiative Created");
        loadData();

    } catch (err) {
        console.error(err);
        alert("Error creating initiative");
    }
}

// JOIN INITIATIVE
async function joinInitiative() {
    try {
        const id = document.getElementById("joinId").value;
        const name = document.getElementById("participantName").value;

        if (!id || !name) {
            alert("Fill all fields");
            return;
        }

        await contract.methods.joinInitiative(id, name)
            .send({ from: account });

        alert("✅ Joined Successfully");
        loadData();

    } catch (err) {
        console.error(err);
        alert("Error joining initiative");
    }
}

// CONTRIBUTE
async function contribute() {
    try {
        const id = document.getElementById("fundId").value;
        const amount = document.getElementById("amount").value;

        if (!id || !amount) {
            alert("Enter valid details");
            return;
        }

        await contract.methods.contribute(id)
            .send({
                from: account,
                value: amount
            });

        alert("💰 Contribution Successful");
        loadData();

    } catch (err) {
        console.error(err);
        alert("Error contributing");
    }
}

// ADD EXPENSE
async function addExpense() {
    try {
        const id = document.getElementById("expId").value;
        const purpose = document.getElementById("purpose").value;
        const amount = document.getElementById("expAmount").value;

        if (!id || !purpose || !amount) {
            alert("Fill all fields");
            return;
        }

        await contract.methods.addExpense(id, purpose, amount)
            .send({ from: account });

        alert("📊 Expense Added");
        loadData();

    } catch (err) {
        console.error(err);
        alert("Error adding expense");
    }
}

// LOAD DATA
async function loadData() {
    try {
        const count = await contract.methods.initiativeCount().call();
        const total = Number(count);

        document.getElementById("total").innerText = total;

        let list = document.getElementById("list");
        list.innerHTML = "";

        let totalFunding = 0;
        let names = [];
        let funds = [];

        for (let i = 1; i <= total; i++) {
            const data = await contract.methods.getInitiative(i).call();

            totalFunding += Number(data[4]);

            const fundingETH = web3.utils.fromWei(data[4].toString(), "ether");

            names.push(data[1]);
            funds.push(Number(fundingETH));

            list.innerHTML += `
            <div class="initiative-card">
                <h3>${data[1]}</h3>
                <p>${data[2]}</p>
                <p><b>Category:</b> ${data[3]}</p>
                <p><b>Funding:</b> ${fundingETH} ETH</p>
                <p><b>Participants:</b> ${data[5]}</p>
            </div>`;
        }

        const ethFunding = web3.utils.fromWei(totalFunding.toString(), "ether");
        document.getElementById("funding").innerText = ethFunding;

        // 🔥 PROGRESS
        const progress = Math.min(100, total * 10);
        document.getElementById("progress").innerText = progress + "%";

        document.querySelector(".circle").style.background =
            `conic-gradient(#00f5a0 ${progress}%, #444 ${progress}%)`;

        // 📊 BAR CHART
        if (barChart) barChart.destroy();

        barChart = new Chart(document.getElementById("barChart"), {
            type: "bar",
            data: {
                labels: names,
                datasets: [{
                    label: "Funding (ETH)",
                    data: funds
                }]
            }
        });

    } catch (err) {
        console.error(err);
        alert("Error loading data");
    }
}