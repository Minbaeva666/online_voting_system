FROM opensuse/leap:15.5

RUN zypper refresh && zypper install -y curl tar gzip

RUN curl -fsSL https://fastdl.mongodb.org/linux/mongodb-linux-x86_64-ubuntu1804-6.0.5.tgz -o mongodb.tgz && \
    tar -xzf mongodb.tgz && \
    mv mongodb-linux-x86_64-ubuntu1804-6.0.5 /usr/local/mongodb && \
    rm mongodb.tgz

ENV PATH="/usr/local/mongodb/bin:${PATH}"

RUN mkdir -p /data/db

EXPOSE 27017

CMD ["mongod", "--dbpath", "/data/db", "--bind_ip_all"]
