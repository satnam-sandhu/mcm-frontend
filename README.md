# MCP Frontend Repository.

The repository handles the code base for the frontend of the product. The product is built with ReactJS as a core library.

## Configure ENV.

Based on the env you are configuring, clone `.env.sample` and rename to the env you want as `.env.[dev|prod|qa|uat]` and save on the root directory.

## Deployment to S3.

The Frontend is scripted to deploy on s3 bucket which are connected to cloudfront.

The Config file for the different S3 and Cloudfront env are provided to the team confidentialy.

To Deploy the build to a specific bucket.

Configure the S3 and IAM informations on the `env.[environment]` you want to deploy with the following variables.

```
DEPLOY_ENV=[env]
DEPLOY_LOCAL_BUILD_PATH= build/
DEPLOY_S3_COFIG_PATH=s3.[env].js
DEPLOY_CF_URL=
```

Also, Add a `s3.[env].js` config file on the root with the following JSON object.

```
module.exports = {
    secretToken: "AWS_SECRET_TOKEN",
    accessKey:"AWS_ACCESS_TOKEN",
    userName:"AWS_IAM_USER_NAME",
    bucketRegion:"AWS_S3_BUCKET_REGION",
    bucketName:"AWS_S3_BUCKET_NAME"
}
```

and run `npm run deploy:[dev|qa|uat|prod]` for the script to kick in and follow the steps on the script executed.
