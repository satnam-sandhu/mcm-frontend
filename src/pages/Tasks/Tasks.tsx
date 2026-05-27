import { FC } from 'react';
import { Routes, Route } from 'react-router-dom';

import { TasksList } from './TasksList';
import { AssignedTasksList } from './AssignedTasksList';
import { TaskAddEditDetail } from './TaskAddEditDetail';
import { TaskViewDetail } from './TaskViewDetail';
import { TaskPreviewDetail } from './TaskPreviewDetail';

import { TaskProvider } from './context/tasks';
import { ResourceProvider } from 'pages/Resources/context/resources';
import { UserProvider } from 'pages/Users/context/users';
import { ConnectionProvider } from 'pages/Connections/context/connections';
import { TagProvider } from 'pages/Tags/context/tags';

export interface TasksProps {
	userType: string;
}

export const TasksPage: FC<TasksProps> = ({ userType, ..._props }: TasksProps) => {
	return (
		<TagProvider>
			<UserProvider>
				<ResourceProvider>
					<TaskProvider>
						<ConnectionProvider>
							<Routes>
								<Route
									path={`/add`}
									element={<TaskAddEditDetail userType={userType} />}
								/>
								<Route path={`/view/:id`} element={<TaskViewDetail />} />
								<Route
									path={`/preview`}
									element={<TaskPreviewDetail isPreview={true} />}
								/>
								<Route
									path={`/:mode/:id`}
									element={<TaskAddEditDetail userType={userType} />}
								/>
								<Route
									path={`/assigned-tasks`}
									element={<AssignedTasksList userType={userType} {..._props} />}
								/>
								<Route
									path={`/`}
									element={<TasksList userType={userType} {..._props} />}
								/>
							</Routes>
						</ConnectionProvider>
					</TaskProvider>
				</ResourceProvider>
			</UserProvider>
		</TagProvider>
	);
};
