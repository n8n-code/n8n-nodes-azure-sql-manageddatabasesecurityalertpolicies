import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureSqlManageddatabasesecurityalertpolicies implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure SQL Manageddatabasesecurityalertpolicies',
                name: 'N8nDevAzureSqlManageddatabasesecurityalertpolicies',
                icon: { light: 'file:./azure-sql-manageddatabasesecurityalertpolicies.png', dark: 'file:./azure-sql-manageddatabasesecurityalertpolicies.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure SQL Database RESTful API manages database services.',
                defaults: { name: 'Azure SQL Manageddatabasesecurityalertpolicies' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureSqlManageddatabasesecurityalertpoliciesApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
