pipeline {
    agent any

    environment {
        PATH = "/opt/homebrew/bin:/usr/local/bin:${env.HOME}/.docker/bin:/Applications/Docker.app/Contents/Resources/bin:${env.PATH}"
        IMAGE_NAME = "lab7-app:latest"
        CONTAINER_NAME = "lab7-app"
        HOST_PORT = "5008"
    }

    options {
        disableConcurrentBuilds()
        timestamps()
    }

    triggers {
        pollSCM('H/2 * * * *')
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Verify Environment') {
            steps {
                sh '''
                    node -v
                    npm -v
                    git --version
                    docker --version
                    docker info --format '{{.ServerVersion}}'
                '''
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Run Automated Tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t "$IMAGE_NAME" .'
            }
        }

        stage('Deploy Application') {
            steps {
                sh '''
                    docker rm -f "$CONTAINER_NAME" || true

                    docker run -d \
                        --name "$CONTAINER_NAME" \
                        -p "$HOST_PORT:5000" \
                        "$IMAGE_NAME"
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                sh '''
                    sleep 5

                    docker ps
                    docker logs "$CONTAINER_NAME"

                    curl --fail \
                        --retry 15 \
                        --retry-all-errors \
                        --retry-delay 2 \
                        --connect-timeout 5 \
                        --max-time 10 \
                        "http://127.0.0.1:$HOST_PORT/api/health"
                '''
            }
        }
    }

    post {
        success {
            echo 'CI/CD pipeline completed successfully.'
            echo 'Application deployed at http://localhost:5008'
        }

        failure {
            echo 'CI/CD pipeline failed.'
            sh 'docker logs "$CONTAINER_NAME" || true'
        }

        always {
            echo 'Pipeline execution completed.'
        }
    }
}
