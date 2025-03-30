const fs = require('fs');
const yaml = require('yaml');
const ethers = require('ethers');

const randomBetween = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

const getBuildType = (args) => {

    const isLocalRepositoriesMode = args.find(x => x == '--local-repositories') != undefined;

    if (isLocalRepositoriesMode) {
        return {
            context : '../',
            dockerfile: './Dockerfile-local-repositories',
        };
    }
    return '.';
}

const getImageType = (args) => {

    const isLocalRepositoriesMode = args.find(x => x == '--local-repositories') != undefined;

    if (isLocalRepositoriesMode) {
        return 'docker-chaos-monkey';
    }
    return undefined;
}

const generateDockerCompose = (numNodes, args) => {
    let services = {};
    let baseIp = 2;

    for (let i = 0; i < numNodes; i++) {
        const nodeName = `monkey${i + 1}`;

        services[nodeName] = {
            build: getBuildType(args),
            image: getImageType(args),
            container_name: nodeName,
            command: "npm run prod",
        };
    }

    const dockerCompose = {
        version: '3.8',
        services,
    };

    fs.writeFileSync(`docker-compose-${numNodes}-nodes.yml`, yaml.stringify(dockerCompose));
    console.log(`Fichier docker-compose-${numNodes}-nodes.yml généré avec succès.`);
};

// Utilisation : node docker-compose-x.js 50
const args = process.argv.slice(2);
const numNodes = parseInt(args[0], 10);

generateDockerCompose(numNodes, args);