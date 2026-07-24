---
title: "Troubleshooting"
source: https://docs.kaleido.io/software/quickstart/troubleshooting
scraped_at: 2026-07-24T12:52:05.018Z
---

# Troubleshooting

Resolve common issues encountered during Quick Start installation.

---

## Quick diagnostic commands[​](./index.md#quick-diagnostic-commands "Direct link to Quick diagnostic commands")

```
# Check cluster healthkubectl get nodeskubectl get pods --all-namespaces# Check platform statuskubectl get instance kaleidoplatformkubectl get pods -l kaleido/instance-name=kaleidoplatform# Check prerequisiteskubectl get pods -l app.kubernetes.io/name=postgresqlkubectl get pods -n ingress-haproxykubectl get pods -n cert-managerkubectl get pods -l app=keycloak
```

---

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

### Docker Not Starting[​](./index.md#docker-not-starting "Direct link to Docker Not Starting")

```
# macOSopen -a Docker# Linuxsudo systemctl start docker
```

### JFrog Authentication Fails[​](./index.md#jfrog-authentication-fails "Direct link to JFrog Authentication Fails")

Test credentials:

```
curl -u "${JFROG_USERNAME}:${JFROG_TOKEN}" \  https://kaleidoio.jfrog.io/artifactory/api/system/ping
```

If authentication fails:

- Verify username and token for typos
- Confirm token has not expired
- Regenerate token if needed

### Corporate Proxy Issues[​](./index.md#corporate-proxy-issues "Direct link to Corporate Proxy Issues")

Configure proxy settings:

```
export HTTP_PROXY="http://proxy.company.com:8080"export HTTPS_PROXY="http://proxy.company.com:8080"export NO_PROXY="localhost,127.0.0.1,.local"
```

---

## KinD cluster creation[​](./index.md#kind-cluster-creation "Direct link to KinD cluster creation")

### Error: "cluster already exists"[​](./index.md#error-cluster-already-exists "Direct link to Error: &quot;cluster already exists&quot;")

```
kind delete cluster --name kaleidoplatformkind create cluster --config kind-config.yaml --name kaleidoplatform
```

### Error: "docker: command not found"[​](./index.md#error-docker-command-not-found "Direct link to Error: &quot;docker: command not found&quot;")

Ensure Docker Desktop is installed and running:

```
docker ps
```

### Error: "Cannot connect to the Docker daemon"[​](./index.md#error-cannot-connect-to-the-docker-daemon "Direct link to Error: &quot;Cannot connect to the Docker daemon&quot;")

```
# macOSopen -a Docker# Linuxsudo systemctl start docker
```

### Node Stuck in "NotReady" State[​](./index.md#node-stuck-in-notready-state "Direct link to Node Stuck in &quot;NotReady&quot; State")

Wait 60 seconds, then check again:

```
kubectl get nodes
```

If still NotReady:

```
kind delete cluster --name kaleidoplatformkind create cluster --config kind-config.yaml --name kaleidoplatform
```

### Port Already in Use[​](./index.md#port-already-in-use "Direct link to Port Already in Use")

Find what's using the port:

```
lsof -i :80lsof -i :443
```

Stop the conflicting service or modify `kind-config.yaml` to use different ports.

---

## Prerequisites installation[​](./index.md#prerequisites-installation "Direct link to Prerequisites installation")

### PostgreSQL CrashLoopBackOff[​](./index.md#postgresql-crashloopbackoff "Direct link to PostgreSQL CrashLoopBackOff")

Check logs:

```
kubectl logs -l app.kubernetes.io/name=postgresql
```

Common causes:

- Insufficient disk space
- Permission issues

Solution:

```
# Delete and recreatekubectl delete pvc data-postgresql-0helm uninstall postgresql# Re-run PostgreSQL installation steps
```

> **Note**: If the PostgreSQL volume needs resizing, delete the PVC and recreate PostgreSQL with a larger `persistence.size` value. Alternatively, increase Docker resource limits if running in Docker Desktop.

### Ingress Controller Not Starting[​](./index.md#ingress-controller-not-starting "Direct link to Ingress Controller Not Starting")

Check status:

```
kubectl describe pod -n ingress-haproxy -l app.kubernetes.io/name=haproxy-ingress
```

Wait 1-2 minutes, then run the verification command again.

### cert-manager Pods Not Ready[​](./index.md#cert-manager-pods-not-ready "Direct link to cert-manager Pods Not Ready")

Check pods:

```
kubectl get pods -n cert-managerkubectl logs -n cert-manager -l app=cert-manager
```

Wait for webhook to be ready:

```
kubectl wait --for=condition=ready pod -n cert-manager -l app=webhook --timeout=120s
```

### Keycloak Setup Job Fails[​](./index.md#keycloak-setup-job-fails "Direct link to Keycloak Setup Job Fails")

Check logs:

```
kubectl logs job/keycloak-setup-users
```

Delete job to retry:

```
kubectl delete job keycloak-setup-users
```

The job will recreate automatically.

### Keycloak Pod Takes Too Long[​](./index.md#keycloak-pod-takes-too-long "Direct link to Keycloak Pod Takes Too Long")

Keycloak typically takes 3-5 minutes to start. Check progress:

```
kubectl logs -f -l app=keycloak
```

---

## Platform installation[​](./index.md#platform-installation "Direct link to Platform installation")

### Instance Stuck in "Pending"[​](./index.md#instance-stuck-in-pending "Direct link to Instance Stuck in &quot;Pending&quot;")

Check operator logs:

```
kubectl logs -l control-plane=controller-manager -c manager --tail=50
```

Describe instance for events:

```
kubectl describe instance kaleidoplatform
```

### Pods in CrashLoopBackOff[​](./index.md#pods-in-crashloopbackoff "Direct link to Pods in CrashLoopBackOff")

Check pod logs:

```
kubectl logs kaleidoplatform-am-xxxkubectl logs kaleidoplatform-apigw-xxx
```

Check database connectivity:

```
kubectl run test-db --image=postgres:15 --rm -it --restart=Never -- \  psql -h postgresql -U postgres -c "SELECT 1"
```

### Image Pull Errors[​](./index.md#image-pull-errors "Direct link to Image Pull Errors")

Check pod events:

```
kubectl describe pod kaleidoplatform-apigw-xxx
```

Verify images are available:

```
kubectl logs -l control-plane=controller-manager -c manager | grep -i image
```

### Migration Jobs Fail[​](./index.md#migration-jobs-fail "Direct link to Migration Jobs Fail")

Check migration job logs:

```
kubectl logs job/kaleidoplatform-am-xxx-migrationskubectl logs job/kaleidoplatform-sm-xxx-migrations
```

Delete job and wait for the platform operator to recreate the job:

```
kubectl delete job kaleidoplatform-am-xxx-migrations
```

---

## Platform access[​](./index.md#platform-access "Direct link to Platform access")

### Cannot Access Platform UI[​](./index.md#cannot-access-platform-ui "Direct link to Cannot Access Platform UI")

Check ingress:

```
kubectl get ingresscurl -k https://kaleido.127.0.0.1.nip.io
```

Verify port mappings:

```
docker ps --filter name=kaleidoplatform-control-plane --format "table {{.Names}}\t{{.Ports}}"
```

Expected: Ports 80 and 443 mapped to localhost.

### Certificate Errors[​](./index.md#certificate-errors "Direct link to Certificate Errors")

The Quick Start uses self-signed certificates. Browser warnings are expected.

To trust the certificate:

```
# Export CA certificatekubectl get secret -n cert-manager selfsigned-ca-tls \  -o go-template='{{ index .data "ca.crt" | base64decode }}' > ca.crt# Import to system (macOS)sudo security add-trusted-cert -d -r trustRoot -k /Library/Keychains/System.keychain ca.crt
```

### Keycloak Login Fails[​](./index.md#keycloak-login-fails "Direct link to Keycloak Login Fails")

Default credentials:

- Username: `admin`
- Password: `admin`

Reset admin password if needed:

```
kubectl exec -it keycloak-0 -- /opt/keycloak/bin/kcadm.sh config credentials \  --server http://localhost:8080 --realm master --user admin --password adminkubectl exec -it keycloak-0 -- /opt/keycloak/bin/kcadm.sh set-password \  --realm kaleido --username admin --new-password admin2
```

---

## General issues[​](./index.md#general-issues "Direct link to General issues")

### Insufficient Resources[​](./index.md#insufficient-resources "Direct link to Insufficient Resources")

Check Docker resource limits:

```
docker info | grep -i memorydocker info | grep -i cpu
```

Minimum requirements:

- 8 GB RAM allocated
- 4 CPUs allocated

Adjust in Docker Desktop → Settings → Resources.

### Disk Space Issues[​](./index.md#disk-space-issues "Direct link to Disk Space Issues")

Check available space:

```
df -hdocker system df
```

Clean up Docker resources:

```
docker system prune -a --volumes
```

### Cluster is Slow[​](./index.md#cluster-is-slow "Direct link to Cluster is Slow")

Check node resources:

```
kubectl top nodeskubectl top pods --all-namespaces
```

> **Note**: `kubectl top` requires the [Metrics Server](https://github.com/kubernetes-sigs/metrics-server) to be installed in the cluster.

Reduce resource contention by stopping unnecessary applications.

---

## Complete cleanup[​](./index.md#complete-cleanup "Direct link to Complete cleanup")

### Delete Everything[​](./index.md#delete-everything "Direct link to Delete Everything")

```
# Delete KinD cluster (removes everything)kind delete cluster --name kaleidoplatform# Verify cleanupkind get clustersdocker ps -a | grep kaleido
```

### Start Fresh[​](./index.md#start-fresh "Direct link to Start Fresh")

```
# Complete cleanupkind delete cluster --name kaleidoplatformdocker system prune -f# Start over - download kind-config.yaml from artifacts/ and run:kind create cluster --config kind-config.yaml --name kaleidoplatform
```

---

## Getting help[​](./index.md#getting-help "Direct link to Getting help")

If none of these solutions resolve the issue:

1. **Check logs**: Capture relevant pod/operator logs
2. **Export diagnostics**: `kubectl get all --all-namespaces`
3. **Contact support**: See [Opening a support ticket](../../support/tickets/index.md) for details on how to contact Kaleido support
