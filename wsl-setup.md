## Installing WSL2 with Debian Distro and Setting up Tools

### Step 1: Install WSL 2

1. Run Terminal as Administrator

2. Install the WSL features without installing the default Ubuntu distribution
```shell
wsl --install --no-distribution
```

### Step 2: Ensure WSL 2 is the Default Version

```shell
wsl --set-default-version 2
```

### Step 3: Install debian distro

```shell
wsl --install -d Debian
```

### Step 4: Update the packages and install prerequisites for docker

```shell
sudo apt update && sudo apt upgrade -y
sudo apt install ca-certificates curl -y
```

### Step 5: Add Docker's official GPG Key

```shell
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/debian/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
```

### Step 6: Add the Docker Repository

```shell
echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/debian \
  $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | \
  sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
```

### Step 7: Install Docker Engine and CLI

```shell
sudo apt update
sudo apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin -y
```

### Step 8: Start the docker service

```shell
sudo service docker start
```

### Step 9: Run Docker Without Sudo

Add current user to the docker group:
```shell
sudo usermod -aG docker $USER
newgrp docker
```
