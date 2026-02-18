### Disclaimer

Este projeto ainda está em desenvolvimento, ainda existem diversos pontos que podem ser aprimorados. 
This project is still a work in progress, there are still several aspects that can be refined.


### [pt-br]

## Visão geral

Este repositório contém duas versões do mesmo projeto:

1. Versão base (implementação original do desafio)
2. Versão aprimorada (implementação estendida e com mais funcionalidades)

Ambas as versões utilizam a API JSONPlaceholder para simular um sistema CRUD de posts.

## 1. Versão Base

A versão base implementa:

- Busca de posts via API
- Renderização no DOM
- Criação de novos posts (POST)
- Interação simples com modal
- Manipulação direta do DOM

## 2. Versão Expandida

A versão expandida inclui melhorias estruturais:

- Event Delegation para elementos dinâmicos
- Uso de data-id para identificar posts
- Gerenciamento de estado local centralizado
- Estrutura preparada para edição (PUT)
- Estrutura preparada para exclusão (DELETE)
- Organização de eventos via init
- Separação de responsabilidades (render / estado / eventos)
- Validação de formulário aprimorada

Principais melhorias:

- O DOM não é usado como fonte de dados
- Posts armazenados localmente
- Elementos dinâmicos não perdem 'eventListeners'
- Estrutura escalável e organizada

---

### [en]

## Overview

This repository contains two versions of the same project:

1. Base Version (original challenge implementation)
2. Expanded Version (improved implementation)

Both versions use the JSONPlaceholder API to simulate a posts CRUD system.

## 1. Base Version

The basic version implements:

- Fetching posts from API
- Rendering posts to the DOM
- Creating new posts (POST)
- Simple modal interaction
- Direct DOM manipulation

## 2. Expanded Version

This version expands the original implementation with:

- Event Delegation for dynamic elements
- Data attributes (data-id) for post identification
- Centralized local state management
- Edit functionality (PUT logic structure)
- Delete functionality (DELETE logic structure)
- Cleaner event organization (init pattern)
- Separation of responsibilities (render / state / events)
- Improved form validation messaging

Main improvements:

- DOM is not used as the data source
- Posts are stored in a local state array
- Dynamic elements do not lose 'eventListeners'
- Scalable structure

