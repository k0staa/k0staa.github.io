FROM ruby:3.3-bookworm

WORKDIR /blog
COPY Gemfile Gemfile.lock ./
ENV BUNDLE_FROZEN=true
RUN bundle install

EXPOSE 4001
CMD ["./start_locally.sh"]

