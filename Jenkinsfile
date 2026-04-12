pipeline {
    agent any

    tools {
        nodejs "NodeJS-22"
    }

    environment {
        PROJECT_NAME = "FinanceQA Pro"
        TEST_RESULTS = "cypress/reports"
    }

    stages {

        stage("Checkout") {
            steps {
                echo "========== Checking out source code =========="
                checkout scm
            }
        }

        stage("Install Dependencies") {
            steps {
                echo "========== Installing npm dependencies =========="
                bat "npm ci"
            }
        }

        stage("Run API Tests") {
            steps {
                echo "========== Running Cypress API Test Suite =========="
                bat "npx cypress run --spec cypress/e2e/api/**/*.cy.js --reporter mochawesome"
            }
            post {
                always {
                    echo "========== API Tests Complete =========="
                }
            }
        }

        stage("Publish Results") {
            steps {
                echo "========== Publishing Test Reports =========="
                publishHTML([
                    allowMissing: true,
                    alwaysLinkToLastBuild: true,
                    keepAll: true,
                    reportDir: "cypress/reports",
                    reportFiles: "*.html",
                    reportName: "Cypress API Test Report",
                    reportTitles: "FinanceQA Pro - Test Results"
                ])
            }
        }

    }

    post {
        success {
            echo "BUILD SUCCESS - All API tests passed!"
        }
        failure {
            echo "BUILD FAILED - Check test reports for details"
        }
        always {
            echo "Pipeline execution complete."
        }
    }
}
