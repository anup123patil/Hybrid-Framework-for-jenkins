pipeline {

    agent any

    options {
        timestamps()
    }

    stages {

        // STAGE 1: Checkout Code

        stage('Checkout Code') {

            steps {

                echo 'Downloading project from GitHub'

                checkout scm

            }

        }


        // STAGE 2: Install Dependencies

        stage('Install Dependencies') {

            steps {

                echo 'Installing npm dependencies'

                bat 'npm ci'

            }

        }


        // STAGE 3: Install Playwright Browser

        stage('Install Playwright Browsers') {

            steps {

                echo 'Installing Chromium browser'

                bat 'npx playwright install chromium'

            }

        }


        // STAGE 4: Execute Test Cases

        stage('Execute Playwright Tests') {

            steps {

                echo 'Executing Playwright test cases'

                bat 'npx playwright test'

            }

        }


        // STAGE 5: Publish Reports

        stage('Publish Test Reports') {

            steps {

                echo 'Publishing Playwright Reports'

            }

        }

    }


    // POST EXECUTION

    post {

        always {

            // Publish HTML Report

            publishHTML(target: [

                allowMissing: true,

                alwaysLinkToLastBuild: true,

                keepAll: true,

                reportDir: 'playwright-report',

                reportFiles: 'index.html',

                reportName: 'Playwright HTML Report'

            ])


            // Publish JUnit Results

            junit(
                testResults: 'test-results/e2e-junit.xml',
                allowEmptyResults: true
            )


            // Archive Screenshots, Videos and Reports

            archiveArtifacts(
                artifacts: 'playwright-report/**/*, test-results/**/*',
                allowEmptyArchive: true
            )

        }

    }

}