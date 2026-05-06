import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object().shape({
  name: yup.string().required('Project name is required'),
  description: yup.string(),
  // For demo purposes, we'll let it be a comma separated string of IDs or just simple text for members
  members: yup.string()
});

const ProjectForm = ({ onSubmit, isSubmitting }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const submitHandler = (data) => {
    // Transform members string to array of numbers
    const formattedData = {
      ...data,
      members: data.members 
        ? data.members.split(',').map(m => parseInt(m.trim(), 10)).filter(m => !isNaN(m)) 
        : []
    };
    onSubmit(formattedData);
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Project Name *</label>
        <input
          {...register('name')}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          placeholder="e.g. Website Redesign"
        />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          {...register('description')}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          rows="3"
          placeholder="Brief description of the project..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Members (User Roll Nos, comma separated)</label>
        <input
          {...register('members')}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          placeholder="1, 2"
          defaultValue=""
        />
        <p className="text-xs text-gray-500 mt-1">Leave empty if no initial members.</p>
      </div>

      <div className="pt-4 flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 font-medium"
        >
          {isSubmitting ? 'Creating...' : 'Create Project'}
        </button>
      </div>
    </form>
  );
};

export default ProjectForm;
