# Co Authorship

The project builds a co-authorship network from publication data:
- Node: Author
- Edge: A relationship between two authors who appear in the same publication

The resulting network can be analyzed to explore central authors, connected components, and author-to-author relationships. The UI provides inputs for author IDs and triggers different analysis scenarios through the "Ister" buttons.

### Visuals and Notes

1) Full network overview
- Shows the overall topology of the network.
- The network may contain multiple connected components rather than a single giant component.

![Full Network Overview](/assets/projects/co-authorship/network_full.png)

2) Connected components and star-like patterns
- Makes structural patterns more apparent, including star-like subgraphs where one central author connects to many others.
- Such patterns are common in academic collaboration networks.

![Connected Components](/assets/projects/co-authorship/components.png)

3) Interactive UI and control panel
- Allows users to enter author IDs and run different scenarios.
- The right-side panel triggers analysis operations such as author-to-author queries, removing an author node, and a longest-path style scenario.

![UI and Control Panel](/assets/projects/co-authorship/graph_ui_with_controls.png)

## Scenarios (Ister Buttons) - English

The "Ister" buttons are designed to trigger different graph analysis scenarios using the provided author ID inputs. Depending on the implementation, each button runs a specific operation over the graph.

1. Ister
- Build and visualize the co-authorship graph.

2. Ister
- Analyze the relationship between two author IDs (direct or indirect connectivity).

3. Ister
- Remove an author node from the graph (delete the node and its edges).

4. Ister
- Analyze connected components (how the graph is partitioned into subgraphs).

5. Ister
- Identify the author(s) with the highest degree (most collaborations).

6. Ister
- Show a selected author's local subgraph (ego network / neighborhood).

7. Ister
- Run a longest-path style scenario starting from a given author ID to inspect the network's spread.

## Run Instructions (English)

- If the project is a single-file script:
  python yazar_projesi.py

If external dependencies are required, add a requirements.txt and install with:
  pip install -r requirements.txt

## Repository Notes

- assets/ contains the images used in this README.
- IDE and cache directories (such as .vs and __pycache__) are intentionally ignored via .gitignore.