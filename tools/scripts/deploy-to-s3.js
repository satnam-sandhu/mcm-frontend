const prompts = require("prompts");
const path = require("path");
const exec = require("child_process").exec;
const logger = require("./chalk");
const ora = require("ora");
const log = console.log;
const rootPath = `${path.resolve(__dirname, `../../`)}`;
var env = {};
let s3Config = {};
const S3 = require("./../helpers/s3");

const InfoKEYVALUE = (env, key, title) => {
  return new Promise((resolve, reject) => {
    env[key]
      ? log(`${logger.key(title)}: ${logger.value(env[key])}`)
      : reject(`${key} not found on env file.`);
    resolve();
  });
};

const executeEnviromentInformations = async (env) => {
  return new Promise(async (resolve, reject) => {
    InfoKEYVALUE(env, "DEPLOY_ENV", "Environment")
      .then(() =>
        InfoKEYVALUE(env, "DEPLOY_LOCAL_BUILD_PATH", "Local Build Folder")
      )
      .then(() => InfoKEYVALUE(env, "DEPLOY_S3_COFIG_PATH", "S3 Config Path"))
      .then(async () => {
        s3Config = require(`${rootPath}/${env.DEPLOY_S3_COFIG_PATH}`);
        log(logger.info(JSON.stringify(s3Config, undefined, 4)));
        const response = await prompts([
          {
            type: "confirm",
            name: "conf",
            message: "Attention: Is the above configuration looks good?",
            initial: true,
          },
          {
            type: "confirm",
            name: "Build",
            message: "Do we need to build & deploy?",
            initial: true,
          },
        ]);
        log(`\n`);
        if (response) {
          resolve(response);
        } else {
          reject("User Canceled.");
        }
      })
      .catch((e) => {
        return reject(e);
      });
  });
};

const buildSource = (env) => {
  return new Promise((resolve, reject) => {
    log(logger.info("Build Processing...\n"));
    const spinner = ora(
      logger.info(`executing script: npm run build:${env.toLowerCase()}`)
    ).start();
    const build = exec(
      `npm run build:${env.toLowerCase()}`,
      async (err, stdout, stderr) => {
        spinner.clear();
        if (err) {
          spinner.fail();
          log(logger.error(stdout));
          reject(`Build Error: Error Building`);
        } else {
          spinner.succeed();
          resolve();
        }
      }
    );
  });
};

const lsDirectory = () => {
  return new Promise((resolve, reject) => {
    exec(
      `ls -al ${rootPath}/${env.DEPLOY_LOCAL_BUILD_PATH}`,
      async (err, stdout, stderr) => {
        if (err) {
          reject(`Build Error: Error Listing.`);
        }
        log(stdout);
        resolve();
      }
    );
  });
};

const main = async (env) => {
  try {
    log(
      logger.info(
        "============================================\nS3 Deployment\n============================================\n\n"
      )
    );
    log(logger.info("Environment Variables:\n"));
    const { conf, Build } = await executeEnviromentInformations(env);
    if (!conf) {
      process.exit(0);
      return;
    }
    //Build the Source if Build selected.
    if (Build) {
      await buildSource(env.DEPLOY_ENV);
    }
    log(`\n`);
    log(logger.success(`Listing of files to be uploaded:`));
    //List out the files to be pushed.
    await lsDirectory();
    log(`\n`);
    const { Proceed } = await prompts([
      {
        type: "confirm",
        name: "Proceed",
        message: "Proceed with upload?",
        initial: true,
      },
    ]);
    if (!Proceed) {
      process.exit(0);
      return;
    }

    //Upload to s3.

    const client = new S3(
      `${rootPath}/${env.DEPLOY_LOCAL_BUILD_PATH}`,
      s3Config
    );
    const existingFiles = await client.getBucketObjects();
    if (existingFiles.length > 0) {
      log(logger.key(`Deleting ${existingFiles.length} files...`));
      const dS = ora(logger.info(`Processing...`)).start();
      await client.clearBucket(existingFiles);
      dS.clear();
      dS.succeed();
    }
    log(logger.key("\nUploading files..."));
    const uS = ora(logger.info(`Processing...`)).start();
    await client.syncBucket();
    uS.clear();
    uS.succeed();
    const website = await client.getBucketWebsite();
    log(
      logger.info(
        `\nURL: ${website || "enable static website hosting to see the URL"}`
      )
    );
    log(
      logger.info(
        `\nCloud Front URL: ${env.DEPLOY_CF_URL || "enable static website hosting to see the URL"}`
      )
    );
    log(logger.success("\nSUCCESS: directory deployed to AWS S3"));
  } catch (e) {
    log(logger.error(`\n${e}`));
    process.exit(1);
  }
};

for (var k in process.env) {
  if (k.startsWith("DEPLOY_")) env[k] = process.env[k];
}

main(env);
