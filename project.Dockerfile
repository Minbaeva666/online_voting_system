FROM opensuse/leap:15.5

RUN zypper refresh && \
    zypper install -y curl git tar gzip xz && \
    curl -fsSL https://nodejs.org/dist/v18.19.0/node-v18.19.0-linux-x64.tar.xz -o node.tar.xz && \
    tar -xJf node.tar.xz -C /usr/local --strip-components=1 && \
    ln -s /usr/local/bin/node /usr/bin/node && \
    ln -s /usr/local/bin/npm /usr/bin/npm && \
    ln -s /usr/local/bin/npx /usr/bin/npx && \
    rm node.tar.xz

RUN mkdir -p /cloud_computing_2025
WORKDIR /cloud_computing_2025

COPY . .          
RUN npm install  

EXPOSE 3000

CMD ["node", "./backend/index.js"]
