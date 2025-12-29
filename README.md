# Survey Voting App (QR-based)
This is a simple real-time survey application that allows users to:

- Create Yes/No surveys
- Share voting links or QR codes
- Vote anonymously
- View live results

Built using:

- Node.js + Express
- MongoDB
- Docker
- Kubernetes (Minikube)


## Run the App with Docker Compose

### Requirements

- Docker installed

### Steps

```bash
# Clone the project
git clone https://gitlab.hof-university.de/kminbaeva/cloud_computing_2025.git
cd CLOUD_COMPUTING_2025

# Run the full stack
docker-compose up --build

#Access the App
#Open in your browser:

http://localhost:3000
Run the App with Kubernetes (Minikube)
Requirements
Docker

Minikube

kubectl

Steps

# Start Minikube
minikube start --driver=docker

# Use Minikube's Docker daemon
# (run this in PowerShell on Windows)
& minikube -p minikube docker-env | Invoke-Expression

# Build Docker images
docker build -t my-project -f project.Dockerfile .
docker build -t mongo:6.0-custom -f mongo.Dockerfile .

# Deploy Mongo and Web apps
kubectl apply -f k8s/mongo-deployment.yaml
kubectl apply -f k8s/web-deployment.yaml

# (optional) Restart deployments after changes
kubectl rollout restart deployment mongo
kubectl rollout restart deployment web1
kubectl rollout restart deployment web2

Access the App via port-forward 

kubectl port-forward svc/web1 3000:3000
Then open: http://localhost:3000

Testing the App
Open the app in your browser
Enter a question and click "Create Survey"
A QR code and links will appear
Use the vote link or scan QR code to vote
View results via result link

Project Structure

cloud_computing_2025/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── .env
├── frontend/
│   ├── create.html
│   ├── vote.html
│   └── results.html
├── k8s/
│   ├── mongo-deployment.yaml
│   └── web-deployment.yaml
├── mongo.Dockerfile
├── project.Dockerfile
├── docker-compose.yml
└── README.md