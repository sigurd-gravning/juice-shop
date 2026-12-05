/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

// Tjuagut Hub runs with its own configuration unless NODE_ENV selects another one (e.g. NODE_ENV=default for upstream Juice Shop)
if (process.env.NODE_ENV === undefined || process.env.NODE_ENV.trim() === '') {
  process.env.NODE_ENV = 'tjuagut'
}

async function app () {
  const { default: validateDependencies } = await import('./lib/startup/validateDependenciesBasic')
  await validateDependencies()

  const server = await import('./server')
  await server.start()
}

app()
  .catch(err => {
    throw err
  })
